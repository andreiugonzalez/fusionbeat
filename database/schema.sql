-- Creación de la Base de Datos
CREATE DATABASE IF NOT EXISTS fusionbeat;
USE fusionbeat;

-- Tabla de Usuarios
CREATE TABLE IF NOT EXISTS users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL UNIQUE,
    email VARCHAR(255) NOT NULL UNIQUE,
    avatar VARCHAR(255),
    bio TEXT,
    dance_level VARCHAR(50) DEFAULT 'Principiante',
    points INT DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Tabla de Categorías Musicales
CREATE TABLE IF NOT EXISTS categories (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    description TEXT,
    cover_image VARCHAR(255),
    icon VARCHAR(100)
);

-- Tabla de Videos
CREATE TABLE IF NOT EXISTS videos (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(150) NOT NULL,
    description TEXT,
    video_url VARCHAR(255) NOT NULL,
    creator_name VARCHAR(100) NOT NULL,
    creator_avatar VARCHAR(255),
    likes_count INT DEFAULT 0,
    category_id INT NOT NULL,
    type ENUM('tutorial', 'libre') DEFAULT 'libre',
    difficulty VARCHAR(50) DEFAULT 'Principiante',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (category_id) REFERENCES categories(id) ON DELETE CASCADE
);

-- Tabla de Mensajes del Chat Comunitario
CREATE TABLE IF NOT EXISTS messages (
    id INT AUTO_INCREMENT PRIMARY KEY,
    sender_name VARCHAR(100) NOT NULL,
    sender_avatar VARCHAR(255),
    content TEXT NOT NULL,
    channel VARCHAR(50) DEFAULT 'General',
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
