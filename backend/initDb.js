import mysql from 'mysql2/promise';
import fs from 'fs';
import path from 'path';
import dotenv from 'dotenv';
import { fileURLToPath } from 'url';

dotenv.config();

const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function run() {
  const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD === 'password' ? '' : process.env.DB_PASSWORD, // Si es 'password', reintentamos vacío por defecto de MySQL
  };

  if (process.env.DB_PASSWORD && process.env.DB_PASSWORD !== 'password') {
    dbConfig.password = process.env.DB_PASSWORD;
  }

  console.log(`🔄 Intentando conectar a MySQL en ${dbConfig.host}:${dbConfig.port} como ${dbConfig.user}...`);

  let connection;
  try {
    connection = await mysql.createConnection(dbConfig);
    console.log('✅ Conectado al servidor MySQL.');
  } catch (error) {
    console.error('❌ Error al conectar al servidor MySQL:', error.message);
    console.log('\nPor favor verifica tu contraseña de MySQL y edita el archivo backend/.env antes de continuar.');
    process.exit(1);
  }
  
  try {
    // Crear base de datos
    await connection.query('CREATE DATABASE IF NOT EXISTS fusionbeat');
    console.log('✅ Base de datos "fusionbeat" creada o ya existente.');
    await connection.query('USE fusionbeat');

    // Leer y ejecutar schema.sql
    const schemaPath = path.join(__dirname, '../database/schema.sql');
    const schemaSql = fs.readFileSync(schemaPath, 'utf8');
    await executeStatements(connection, schemaSql, 'schema.sql');

    // Leer y ejecutar seed.sql
    const seedPath = path.join(__dirname, '../database/seed.sql');
    const seedSql = fs.readFileSync(seedPath, 'utf8');
    await executeStatements(connection, seedSql, 'seed.sql');

    console.log('\n🎉 ¡Inicialización de la base de datos completada con éxito!');
  } catch (err) {
    console.error('❌ Error durante la inicialización:', err.message);
  } finally {
    await connection.end();
  }
}

async function executeStatements(connection, sqlText, filename) {
  // Remover comentarios de tipo -- y comentarios multilinea /* */
  const cleanedSql = sqlText
    .replace(/--.*$/gm, '') 
    .replace(/\/\*[\s\S]*?\*\//g, '');
  
  const statements = cleanedSql
    .split(';')
    .map(st => st.trim())
    .filter(st => st.length > 0);

  console.log(`⏳ Ejecutando sentencias de ${filename} (${statements.length} sentencias)...`);
  for (const statement of statements) {
    // Evitar ejecutar comandos de CREATE DATABASE y USE dentro del loop ya que lo manejamos al inicio
    if (statement.toUpperCase().startsWith('CREATE DATABASE') || statement.toUpperCase().startsWith('USE ')) {
      continue;
    }
    try {
      await connection.query(statement);
    } catch (err) {
      // Ignorar errores de clave primaria duplicada si el seed ya se corrió antes
      if (err.code !== 'ER_DUP_ENTRY' && err.code !== 'ER_TABLE_EXISTS_ERROR') {
        console.warn(`⚠️ Advertencia ejecutando sentencia: ${statement.substring(0, 70)}...`);
        console.warn(`Detalle: ${err.message}`);
      }
    }
  }
  console.log(`✅ Sentencias de ${filename} procesadas.`);
}

run().catch(err => {
  console.error('❌ Error fatal al inicializar base de datos:', err);
  process.exit(1);
});
