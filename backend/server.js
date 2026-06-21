import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { db } from './db.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Log inicial de estado de conexión
app.use((req, res, next) => {
  res.setHeader('X-Database-Fallback', db.isFallback() ? 'true' : 'false');
  next();
});

// Endpoint base
app.get('/api/status', (req, res) => {
  res.json({
    status: 'online',
    fallbackMode: db.isFallback(),
    database: db.isFallback() ? 'In-Memory Mock Database' : 'MySQL Database'
  });
});

// GET /api/categories
app.get('/api/categories', async (req, res) => {
  try {
    const categories = await db.getCategories();
    res.json(categories);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/videos
app.get('/api/videos', async (req, res) => {
  try {
    const { categoryId, type } = req.query;
    const videos = await db.getVideos(categoryId, type);
    res.json(videos);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/videos/:id/like
app.post('/api/videos/:id/like', async (req, res) => {
  try {
    const { id } = req.params;
    const newLikes = await db.likeVideo(id);
    res.json({ success: true, likes_count: newLikes });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/chat
app.get('/api/chat', async (req, res) => {
  try {
    const { channel } = req.query;
    const messages = await db.getMessages(channel);
    res.json(messages);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/chat
app.post('/api/chat', async (req, res) => {
  try {
    const { sender_name, sender_avatar, content, channel } = req.body;
    if (!sender_name || !content) {
      return res.status(400).json({ error: 'Faltan campos obligatorios' });
    }
    const newMessage = await db.addMessage(sender_name, sender_avatar, content, channel);
    res.status(201).json(newMessage);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// GET /api/profile
app.get('/api/profile', async (req, res) => {
  try {
    const profile = await db.getProfile();
    res.json(profile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// PUT /api/profile
app.put('/api/profile', async (req, res) => {
  try {
    const { username, bio, dance_level } = req.body;
    if (!username) {
      return res.status(400).json({ error: 'El nombre de usuario es obligatorio' });
    }
    const updatedProfile = await db.updateProfile(username, bio, dance_level);
    res.json(updatedProfile);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor backend escuchando en http://localhost:${PORT}`);
  console.log(`📡 Modo de base de datos actual: ${db.isFallback() ? '⚠️ MOCK EN MEMORIA (fallback)' : '✅ MYSQL CONNECTED'}`);
});
