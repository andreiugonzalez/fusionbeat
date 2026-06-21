import mysql from 'mysql2/promise';
import dotenv from 'dotenv';

dotenv.config();

let pool = null;
let isFallbackMode = false;

// Mock Data en memoria para cuando MySQL no esté disponible
const mockData = {
  categories: [
    {
      id: 1,
      name: 'Salsa',
      description: 'Aprende los ritmos caribeños, vueltas fluidas y pasos clásicos de la salsa casino y salsa en línea.',
      cover_image: '/videosprueba/fotosalsa.jfif',
      icon: 'Flame'
    },
    {
      id: 2,
      name: 'Hip Hop',
      description: 'Estilo urbano enérgico enfocado en el ritmo, popping, locking y bounce moderno.',
      cover_image: '/videosprueba/hiphopfoto.jpg',
      icon: 'Dribbble'
    },
    {
      id: 3,
      name: 'Breakdance',
      description: 'Domina el toprock, footwork, freeze y acrobacias espectaculares de suelo.',
      cover_image: '/videosprueba/breakdancefoto.avif',
      icon: 'Zap'
    },
    {
      id: 4,
      name: 'Bachata',
      description: 'Danza sensual de República Dominicana centrada en el movimiento de cadera y la conexión.',
      cover_image: '/videosprueba/bachatafoto.jpg',
      icon: 'Heart'
    },
    {
      id: 5,
      name: 'Electro Dance',
      description: 'Movimientos de brazos ultra veloces combinados con juegos de pies al ritmo de la música electrónica.',
      cover_image: '/videosprueba/electrodancefoto.jfif',
      icon: 'Activity'
    }
  ],
  videos: [
    {
      id: 1,
      title: 'Paso Básico de Salsa - Paso a Paso',
      description: 'Aprende las posiciones de los pies y los tiempos de la salsa clásica para principiantes.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-alone-in-a-room-with-warm-light-41870-large.mp4',
      creator_name: 'Prof. Carlos Ruiz',
      creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
      likes_count: 142,
      category_id: 1,
      type: 'tutorial',
      difficulty: 'Principiante'
    },
    {
      id: 2,
      title: 'Brillo de Salsa Casino en Pareja',
      description: 'Improvisación fluida y juegos de pies en nuestra práctica de fin de semana.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-modern-jazz-41874-large.mp4',
      creator_name: 'Laura & Diego',
      creator_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60',
      likes_count: 89,
      category_id: 1,
      type: 'libre',
      difficulty: 'Intermedio'
    },
    {
      id: 3,
      title: 'Fundamentos del Popping y Bounce',
      description: 'Explicación detallada de cómo contraer los músculos al ritmo y mantener el bounce.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-man-dancing-hip-hop-in-the-street-41871-large.mp4',
      creator_name: 'B-Boy Jey',
      creator_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
      likes_count: 256,
      category_id: 2,
      type: 'tutorial',
      difficulty: 'Principiante'
    },
    {
      id: 4,
      title: 'Rutina de Hip Hop Urbana en la Calle',
      description: 'Coreografía rápida con el crew al ritmo de trap old-school.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-group-of-young-people-dancing-in-a-studio-41873-large.mp4',
      creator_name: 'Urban Crew',
      creator_avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=60',
      likes_count: 432,
      category_id: 2,
      type: 'libre',
      difficulty: 'Avanzado'
    },
    {
      id: 5,
      title: 'Cómo hacer un Windmill (Molino) desde cero',
      description: 'Tutorial de power moves: aprende a rotar en la espalda sin lastimarte.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-breakdancer-performing-in-a-neon-lit-room-41872-large.mp4',
      creator_name: 'B-Boy Freeze',
      creator_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
      likes_count: 312,
      category_id: 3,
      type: 'tutorial',
      difficulty: 'Avanzado'
    },
    {
      id: 6,
      title: 'Práctica de Footwork & Baby Freeze',
      description: 'Session libre combinando toprock y congeladas de nivel intermedio.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-guy-dancing-breakdance-on-the-street-41875-large.mp4',
      creator_name: 'Lil Spin',
      creator_avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60',
      likes_count: 198,
      category_id: 3,
      type: 'libre',
      difficulty: 'Intermedio'
    },
    {
      id: 7,
      title: 'Movimiento de Caderas Bachata Dominicana',
      description: 'Tutorial enfocado en el golpe de cadera en el cuarto tiempo.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-woman-dancing-alone-in-a-room-with-warm-light-41870-large.mp4',
      creator_name: 'Elena Castro',
      creator_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
      likes_count: 165,
      category_id: 4,
      type: 'tutorial',
      difficulty: 'Principiante'
    },
    {
      id: 8,
      title: 'Bachata Sensual Freestyle al atardecer',
      description: 'Dejándonos llevar por el sonido y la guitarra dominicana.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-young-woman-dancing-modern-jazz-41874-large.mp4',
      creator_name: 'Marcos & Sofía',
      creator_avatar: 'https://images.unsplash.com/photo-1489980508314-941910ded1f4?w=100&auto=format&fit=crop&q=60',
      likes_count: 210,
      category_id: 4,
      type: 'libre',
      difficulty: 'Intermedio'
    },
    {
      id: 9,
      title: 'Brazos Rápidos: El Látigo y la Hélice',
      description: 'Tutorial avanzado para coordinar giros veloces de hombros y codos.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-breakdancer-performing-in-a-neon-lit-room-41872-large.mp4',
      creator_name: 'CyberArm',
      creator_avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&auto=format&fit=crop&q=60',
      likes_count: 98,
      category_id: 5,
      type: 'tutorial',
      difficulty: 'Avanzado'
    },
    {
      id: 10,
      title: 'Electro Freestyle con luces de Neón',
      description: 'Sesión nocturna de electro dance con pulseras LED.',
      video_url: 'https://assets.mixkit.co/videos/preview/mixkit-guy-dancing-breakdance-on-the-street-41875-large.mp4',
      creator_name: 'NeonDancer',
      creator_avatar: 'https://images.unsplash.com/photo-1519345182560-3f2917c472ef?w=100&auto=format&fit=crop&q=60',
      likes_count: 123,
      category_id: 5,
      type: 'libre',
      difficulty: 'Principiante'
    }
  ],
  messages: [
    {
      id: 1,
      sender_name: 'B-Boy Jey',
      sender_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
      content: '¡Hola a todos! Bienvenidos a FusionBeat. ¿Alguien listo para practicar hoy?',
      channel: 'General',
      created_at: new Date(Date.now() - 3600000).toISOString()
    },
    {
      id: 2,
      sender_name: 'Laura & Diego',
      sender_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60',
      content: '¡Hola Carlos! Sí, hoy subiremos un video nuevo de nuestra sesión de salsa casino.',
      channel: 'General',
      created_at: new Date(Date.now() - 1800000).toISOString()
    },
    {
      id: 3,
      sender_name: 'Elena Castro',
      sender_avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&auto=format&fit=crop&q=60',
      content: '¿Qué les pareció el nuevo tutorial de Bachata Dominicana? Si tienen dudas me avisan.',
      channel: 'General',
      created_at: new Date(Date.now() - 900000).toISOString()
    },
    {
      id: 4,
      sender_name: 'Lil Spin',
      sender_avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=100&auto=format&fit=crop&q=60',
      content: '¡Acabo de subir mi práctica de Footwork y Baby Freeze, dejen sus opiniones!',
      channel: 'General',
      created_at: new Date(Date.now() - 300000).toISOString()
    }
  ],
  user: {
    id: 1,
    username: 'DanceLover99',
    email: 'dancelover@fusionbeat.com',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60',
    bio: 'Apasionada por aprender nuevos estilos de baile. Salsa de corazón, pero explorando Hip Hop y Bachata en FusionBeat.',
    dance_level: 'Principiante',
    points: 350
  }
};

try {
  pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'fusionbeat',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0,
    connectTimeout: 3000
  });

  // Intentamos validar la conexión con un query simple
  await pool.query('SELECT 1');
  console.log('✅ Conexión exitosa a la base de datos MySQL.');
} catch (error) {
  isFallbackMode = true;
  console.warn('⚠️ No se pudo conectar a MySQL. Iniciando en MODO FALLBACK con base de datos en memoria.');
  console.warn('Detalle del error:', error.message);
}

// Métodos de consulta compatibles con fallback
export const db = {
  async getCategories() {
    if (isFallbackMode) {
      return mockData.categories;
    }
    const [rows] = await pool.query('SELECT * FROM categories');
    return rows;
  },

  async getVideos(categoryId, type) {
    if (isFallbackMode) {
      let filtered = [...mockData.videos];
      if (categoryId) {
        filtered = filtered.filter(v => v.category_id === parseInt(categoryId));
      }
      if (type) {
        filtered = filtered.filter(v => v.type === type);
      }
      return filtered;
    }

    let sql = 'SELECT * FROM videos';
    const params = [];
    const conditions = [];

    if (categoryId) {
      conditions.push('category_id = ?');
      params.push(categoryId);
    }
    if (type) {
      conditions.push('type = ?');
      params.push(type);
    }

    if (conditions.length > 0) {
      sql += ' WHERE ' + conditions.join(' AND ');
    }

    const [rows] = await pool.query(sql, params);
    return rows;
  },

  async likeVideo(videoId) {
    if (isFallbackMode) {
      const video = mockData.videos.find(v => v.id === parseInt(videoId));
      if (video) {
        video.likes_count += 1;
        return video.likes_count;
      }
      return 0;
    }

    await pool.query('UPDATE videos SET likes_count = likes_count + 1 WHERE id = ?', [videoId]);
    const [rows] = await pool.query('SELECT likes_count FROM videos WHERE id = ?', [videoId]);
    return rows[0] ? rows[0].likes_count : 0;
  },

  async getMessages(channel = 'General') {
    if (isFallbackMode) {
      return mockData.messages.filter(m => m.channel === channel);
    }
    const [rows] = await pool.query('SELECT * FROM messages WHERE channel = ? ORDER BY created_at ASC', [channel]);
    return rows;
  },

  async addMessage(sender_name, sender_avatar, content, channel = 'General') {
    if (isFallbackMode) {
      const newMessage = {
        id: mockData.messages.length + 1,
        sender_name,
        sender_avatar,
        content,
        channel,
        created_at: new Date().toISOString()
      };
      mockData.messages.push(newMessage);
      return newMessage;
    }

    const [result] = await pool.query(
      'INSERT INTO messages (sender_name, sender_avatar, content, channel) VALUES (?, ?, ?, ?)',
      [sender_name, sender_avatar, content, channel]
    );
    const [rows] = await pool.query('SELECT * FROM messages WHERE id = ?', [result.insertId]);
    return rows[0];
  },

  async getProfile() {
    if (isFallbackMode) {
      return mockData.user;
    }
    // Para simplificar, devolvemos el usuario con id = 1, si no existe devolvemos null
    const [rows] = await pool.query('SELECT * FROM users WHERE id = 1');
    if (rows.length === 0) {
      // Intentamos insertar el usuario por defecto de prueba en la BD
      await pool.query(
        'INSERT INTO users (id, username, email, avatar, bio, dance_level, points) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [1, mockData.user.username, mockData.user.email, mockData.user.avatar, mockData.user.bio, mockData.user.dance_level, mockData.user.points]
      );
      const [newRows] = await pool.query('SELECT * FROM users WHERE id = 1');
      return newRows[0];
    }
    return rows[0];
  },

  async updateProfile(username, bio, dance_level) {
    if (isFallbackMode) {
      mockData.user.username = username;
      mockData.user.bio = bio;
      mockData.user.dance_level = dance_level;
      return mockData.user;
    }

    await pool.query(
      'UPDATE users SET username = ?, bio = ?, dance_level = ? WHERE id = 1',
      [username, bio, dance_level]
    );
    const [rows] = await pool.query('SELECT * FROM users WHERE id = 1');
    return rows[0];
  },

  isFallback() {
    return isFallbackMode;
  }
};
