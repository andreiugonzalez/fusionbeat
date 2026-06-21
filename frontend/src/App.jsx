import React, { useState, useEffect } from 'react';
import LandingPage from './components/LandingPage';
import MainLayout from './components/MainLayout';
import FusionBeatDashboard from './components/FusionBeatDashboard';
import ChatScreen from './components/ChatScreen';
import ProfileScreen from './components/ProfileScreen';
import SettingsScreen from './components/SettingsScreen';

const API_BASE_URL = `http://${window.location.hostname}:5000/api`;

// Datos de fallback en frontend por si el backend Express está apagado
const frontendMockCategories = [
  { id: 1, name: 'Salsa', description: 'Aprende los ritmos caribeños, vueltas y pasos clásicos.', cover_image: '/videosprueba/fotosalsa.jfif', icon: 'Flame' },
  { id: 2, name: 'Hip Hop', description: 'Estilo urbano enérgico centrado en el bounce.', cover_image: '/videosprueba/hiphopfoto.jpg', icon: 'Dribbble' },
  { id: 3, name: 'Breakdance', description: 'Domina el toprock, footwork, freeze y power moves.', cover_image: '/videosprueba/breakdancefoto.avif', icon: 'Zap' },
  { id: 4, name: 'Bachata', description: 'Danza sensual centrada en el movimiento de cadera.', cover_image: '/videosprueba/bachatafoto.jpg', icon: 'Heart' },
  { id: 5, name: 'Electro Dance', description: 'Movimientos de brazos rápidos al ritmo electrónico.', cover_image: '/videosprueba/electrodancefoto.jfif', icon: 'Activity' }
];

const frontendMockVideos = [
  {
    id: 1,
    title: 'Bachata Sensual Freestyle',
    description: 'Demostración de pasos libres de bachata.',
    video_url: '/videosprueba/bachatavideo.mp4',
    creator_name: 'Bailador Pro',
    creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
    likes_count: 142,
    category_id: 4,
    type: 'libre',
    difficulty: 'Intermedio'
  },
  {
    id: 2,
    title: 'Breakdance Power Moves',
    description: 'Improvisación de power moves y freezes.',
    video_url: '/videosprueba/breakdancevideo.mp4',
    creator_name: 'B-Boy Jey',
    creator_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
    likes_count: 256,
    category_id: 3,
    type: 'libre',
    difficulty: 'Avanzado'
  },
  {
    id: 3,
    title: 'Electro House Vibes',
    description: 'Bailando al ritmo de la música electrónica.',
    video_url: '/videosprueba/electrohousevideo.mp4',
    creator_name: 'Electro King',
    creator_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60',
    likes_count: 89,
    category_id: 5,
    type: 'libre',
    difficulty: 'Intermedio'
  },
  {
    id: 4,
    title: 'Hip Hop Coreografía',
    description: 'Coreografía rápida y con mucho groove.',
    video_url: '/videosprueba/hiphopvideo.mp4',
    creator_name: 'Urban Crew',
    creator_avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=60',
    likes_count: 432,
    category_id: 2,
    type: 'libre',
    difficulty: 'Avanzado'
  },
  {
    id: 5,
    title: 'Salsa Cubana Social',
    description: 'Disfrutando en la pista de baile con salsa casino.',
    video_url: '/videosprueba/salsavideoo.mp4',
    creator_name: 'Salsa Lovers',
    creator_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
    likes_count: 312,
    category_id: 1,
    type: 'libre',
    difficulty: 'Intermedio'
  },
  {
    id: 6,
    title: 'Tutorial Básico Bachata',
    description: 'Aprende los pasos básicos de la bachata.',
    video_url: '/videosprueba/tutorialbachata.mp4',
    creator_name: 'Profe Bachata',
    creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
    likes_count: 120,
    category_id: 4,
    type: 'tutorial',
    difficulty: 'Principiante'
  },
  {
    id: 7,
    title: 'Tutorial Básico Breakdance',
    description: 'Aprende tus primeros pasos de toprock y footwork.',
    video_url: '/videosprueba/tutorialbreakdance.mp4',
    creator_name: 'B-Boy Jey',
    creator_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
    likes_count: 210,
    category_id: 3,
    type: 'tutorial',
    difficulty: 'Principiante'
  },
  {
    id: 8,
    title: 'Tutorial Electro Dance',
    description: 'Movimientos de brazos para electro dance.',
    video_url: '/videosprueba/tutorialelectrodance.mp4',
    creator_name: 'Electro King',
    creator_avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&auto=format&fit=crop&q=60',
    likes_count: 95,
    category_id: 5,
    type: 'tutorial',
    difficulty: 'Principiante'
  },
  {
    id: 9,
    title: 'Tutorial Básico Hip Hop',
    description: 'Entiende el bounce y pasos básicos de hip hop.',
    video_url: '/videosprueba/hiphoptutorial.mp4',
    creator_name: 'Urban Crew',
    creator_avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=100&auto=format&fit=crop&q=60',
    likes_count: 340,
    category_id: 2,
    type: 'tutorial',
    difficulty: 'Principiante'
  },
  {
    id: 10,
    title: 'Tutorial Básico Salsa',
    description: 'Aprende las posiciones de los pies en la salsa clásica.',
    video_url: '/videosprueba/tutorialsalsa.mp4',
    creator_name: 'Salsa Lovers',
    creator_avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&auto=format&fit=crop&q=60',
    likes_count: 280,
    category_id: 1,
    type: 'tutorial',
    difficulty: 'Principiante'
  },
  {
    id: 11,
    title: 'Tutorial Calentamiento General',
    description: 'Calentamiento antes de cualquier sesión de baile.',
    video_url: '/videosprueba/tutorialgenerico.mp4',
    creator_name: 'Profe Danza',
    creator_avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60',
    likes_count: 150,
    category_id: 1,
    type: 'tutorial',
    difficulty: 'Principiante'
  }
];

const frontendMockUser = {
  id: 1,
  username: 'DanceLover99',
  email: 'dancelover@fusionbeat.com',
  avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=60',
  bio: 'Apasionada por aprender nuevos estilos de baile. Salsa de corazón, pero explorando Hip Hop y Bachata en FusionBeat.',
  dance_level: 'Principiante',
  points: 350
};

const frontendMockMessages = [
  {
    id: 1,
    sender_name: 'B-Boy Jey',
    sender_avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60',
    content: '¡Hola a todos! Bienvenidos a FusionBeat en modo offline. ¡La música no se detiene!',
    channel: 'General',
    created_at: new Date().toISOString()
  }
];

export default function App() {
  const [activeScreen, setActiveScreen] = useState('landing');
  const [categories, setCategories] = useState(frontendMockCategories);
  const [videos, setVideos] = useState(frontendMockVideos);
  const [messages, setMessages] = useState(frontendMockMessages);
  const [user, setUser] = useState(frontendMockUser);
  const [dbStatus, setDbStatus] = useState({ fallbackMode: true, offline: true });

  // Filtros del dashboard globales para compartirse fácilmente
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeType, setActiveType] = useState(null);

  // Intentar cargar datos desde el backend
  const loadData = async () => {
    try {
      // 1. Probar status
      const statusRes = await fetch(`${API_BASE_URL}/status`);
      if (statusRes.ok) {
        const statusData = await statusRes.json();
        setDbStatus({ ...statusData, offline: false });

        // 2. Cargar categorías
        const catsRes = await fetch(`${API_BASE_URL}/categories`);
        if (catsRes.ok) {
          const catsData = await catsRes.json();
          if (catsData.length > 0) setCategories(catsData);
        }

        // 3. Cargar videos
        const vidsRes = await fetch(`${API_BASE_URL}/videos`);
        if (vidsRes.ok) {
          const vidsData = await vidsRes.json();
          if (vidsData.length > 0) setVideos(vidsData);
        }

        // 4. Cargar perfil
        const profRes = await fetch(`${API_BASE_URL}/profile`);
        if (profRes.ok) {
          const profData = await profRes.json();
          setUser(profData);
        }

        // 5. Cargar chat
        const chatRes = await fetch(`${API_BASE_URL}/chat`);
        if (chatRes.ok) {
          const chatData = await chatRes.json();
          setMessages(chatData);
        }
      }
    } catch (err) {
      console.warn('Conexión con el servidor backend fallida (servidor desconectado). Usando fallback del cliente React.');
      setDbStatus({ fallbackMode: true, offline: true });
    }
  };

  useEffect(() => {
    loadData();
  }, []);

  // Recarga automática periódica del chat para simular tiempo real
  useEffect(() => {
    if (activeScreen === 'chat' && !dbStatus.offline) {
      const interval = setInterval(() => {
        fetch(`${API_BASE_URL}/chat`)
          .then(res => res.json())
          .then(data => setMessages(data))
          .catch(() => {});
      }, 4000);
      return () => clearInterval(interval);
    }
  }, [activeScreen, dbStatus.offline]);

  // Manejador del Like
  const handleLikeVideo = async (videoId) => {
    // Optimistic UI update en local
    setVideos(prevVideos =>
      prevVideos.map(v =>
        v.id === videoId ? { ...v, likes_count: v.likes_count + 1 } : v
      )
    );

    if (dbStatus.offline) return;

    try {
      await fetch(`${API_BASE_URL}/videos/${videoId}/like`, { method: 'POST' });
    } catch (error) {
      console.error('Error al registrar like en backend:', error);
    }
  };

  // Manejador del Chat (Envío de mensaje)
  const handleSendMessage = async (content, channel = 'General', customSender = null, customAvatar = null) => {
    const senderName = customSender || user.username;
    const senderAvatar = customAvatar || user.avatar;

    const localMessage = {
      id: Date.now(),
      sender_name: senderName,
      sender_avatar: senderAvatar,
      content,
      channel,
      created_at: new Date().toISOString()
    };

    // Actualizar localmente de inmediato
    setMessages(prev => [...prev, localMessage]);

    if (dbStatus.offline) return;

    try {
      await fetch(`${API_BASE_URL}/chat`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          sender_name: senderName,
          sender_avatar: senderAvatar,
          content,
          channel
        })
      });
    } catch (error) {
      console.error('Error al enviar mensaje en backend:', error);
    }
  };

  // Guardar Cambios de Perfil
  const handleUpdateProfile = async (username, bio, danceLevel) => {
    // Actualizar localmente
    setUser(prev => ({
      ...prev,
      username,
      bio,
      dance_level: danceLevel
    }));

    if (dbStatus.offline) return;

    try {
      const res = await fetch(`${API_BASE_URL}/profile`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ username, bio, dance_level: danceLevel })
      });
      if (res.ok) {
        const data = await res.json();
        setUser(data);
      }
    } catch (error) {
      console.error('Error al actualizar perfil en backend:', error);
    }
  };

  // Ruteo de pantallas secundarias
  const renderScreen = () => {
    switch (activeScreen) {
      case 'fusionbeat':
      case 'dashboard':
        return (
          <FusionBeatDashboard
            categories={categories}
            videos={videos}
            onLikeVideo={handleLikeVideo}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            activeType={activeType}
            setActiveType={setActiveType}
          />
        );
      case 'chat':
        return (
          <ChatScreen
            messages={messages}
            onSendMessage={handleSendMessage}
            currentUser={user}
          />
        );
      case 'profile':
        return (
          <ProfileScreen
            user={user}
            onUpdateProfile={handleUpdateProfile}
          />
        );
      case 'settings':
        return (
          <SettingsScreen
            dbStatus={dbStatus}
          />
        );
      default:
        return (
          <FusionBeatDashboard
            categories={categories}
            videos={videos}
            onLikeVideo={handleLikeVideo}
            activeCategory={activeCategory}
            setActiveCategory={setActiveCategory}
            activeType={activeType}
            setActiveType={setActiveType}
          />
        );
    }
  };

  if (activeScreen === 'landing') {
    return <LandingPage onEnterApp={() => setActiveScreen('dashboard')} />;
  }

  return (
    <MainLayout
      activeTab={activeScreen === 'dashboard' ? 'fusionbeat' : activeScreen}
      setActiveTab={(tab) => setActiveScreen(tab === 'fusionbeat' ? 'dashboard' : tab)}
      user={user}
      dbStatus={dbStatus}
    >
      {renderScreen()}
    </MainLayout>
  );
}
