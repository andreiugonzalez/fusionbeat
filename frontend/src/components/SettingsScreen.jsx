import React, { useState } from 'react';
import { Settings, Shield, Bell, Eye, Database, Info, ToggleLeft, ToggleRight } from 'lucide-react';

export default function SettingsScreen({ dbStatus }) {
  const [quality, setQuality] = useState('alta');
  const [notifications, setNotifications] = useState({
    newTutorials: true,
    likes: true,
    chatMessages: false,
  });

  const toggleNotification = (key) => {
    setNotifications(prev => ({
      ...prev,
      [key]: !prev[key]
    }));
  };

  return (
    <div className="space-y-8 max-w-3xl">
      <div>
        <h1 className="text-3xl font-extrabold tracking-tight text-white">Ajustes</h1>
        <p className="text-gray-400 text-sm mt-1">Administra tus preferencias de reproducción, notificaciones y conexión de base de datos.</p>
      </div>

      {/* Preferences Section */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center space-x-2 border-b border-dark-border/80 pb-4">
          <Settings className="w-5 h-5 text-neon-purple" />
          <h2 className="text-lg font-bold text-white">Preferencias de Reproducción</h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
          <div>
            <h3 className="text-sm font-bold text-gray-200">Calidad de Video</h3>
            <p className="text-xs text-gray-400 mt-1">Ajusta la calidad de transmisión de los tutoriales y coreografías.</p>
          </div>
          <div>
            <select
              value={quality}
              onChange={(e) => setQuality(e.target.value)}
              className="w-full bg-dark-bg/60 border border-dark-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition"
            >
              <option value="baja">Baja (Ahorro de datos - 360p)</option>
              <option value="normal">Media (Estándar - 720p)</option>
              <option value="alta">Alta (HD - 1080p)</option>
            </select>
          </div>
        </div>
      </div>

      {/* Notifications Section */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center space-x-2 border-b border-dark-border/80 pb-4">
          <Bell className="w-5 h-5 text-neon-pink" />
          <h2 className="text-lg font-bold text-white">Notificaciones de Actividad</h2>
        </div>

        <div className="space-y-4">
          {/* Row 1 */}
          <div className="flex items-center justify-between py-2">
            <div>
              <h3 className="text-sm font-bold text-gray-200">Nuevos Tutoriales</h3>
              <p className="text-xs text-gray-400 mt-0.5">Recibe avisos cuando instructores suban clases paso a paso.</p>
            </div>
            <button onClick={() => toggleNotification('newTutorials')} className="text-white hover:opacity-90">
              {notifications.newTutorials ? (
                <ToggleRight className="w-9 h-9 text-neon-pink" />
              ) : (
                <ToggleLeft className="w-9 h-9 text-gray-500" />
              )}
            </button>
          </div>

          {/* Row 2 */}
          <div className="flex items-center justify-between py-2 border-t border-dark-border/60">
            <div>
              <h3 className="text-sm font-bold text-gray-200">Reacciones y Likes</h3>
              <p className="text-xs text-gray-400 mt-0.5">Avisar cuando otros bailarines le den "Me gusta" a mis videos libres.</p>
            </div>
            <button onClick={() => toggleNotification('likes')} className="text-white hover:opacity-90">
              {notifications.likes ? (
                <ToggleRight className="w-9 h-9 text-neon-pink" />
              ) : (
                <ToggleLeft className="w-9 h-9 text-gray-500" />
              )}
            </button>
          </div>

          {/* Row 3 */}
          <div className="flex items-center justify-between py-2 border-t border-dark-border/60">
            <div>
              <h3 className="text-sm font-bold text-gray-200">Mensajes de Chat</h3>
              <p className="text-xs text-gray-400 mt-0.5">Alertas de menciones directas en las salas comunitarias.</p>
            </div>
            <button onClick={() => toggleNotification('chatMessages')} className="text-white hover:opacity-90">
              {notifications.chatMessages ? (
                <ToggleRight className="w-9 h-9 text-neon-pink" />
              ) : (
                <ToggleLeft className="w-9 h-9 text-gray-500" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Database Connection Instructions */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-6">
        <div className="flex items-center space-x-2 border-b border-dark-border/80 pb-4">
          <Database className="w-5 h-5 text-neon-cyan" />
          <h2 className="text-lg font-bold text-white">Configuración del Servidor MySQL</h2>
        </div>

        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-dark-bg/60 border border-dark-border text-xs leading-relaxed text-gray-300 space-y-3">
            <div className="flex items-center space-x-2 font-bold text-white">
              <Info className="w-4 h-4 text-neon-cyan shrink-0" />
              <span>Instrucciones de Vinculación</span>
            </div>
            <p>
              FusionBeat está equipado con un cliente MySQL integrado. Si la conexión falla, se utiliza una base de datos en memoria local para demostración. Para conectar tu servidor de **MySQL Workbench** local, sigue estos pasos:
            </p>
            <ol className="list-decimal pl-4 space-y-1">
              <li>Abre **MySQL Workbench** y conéctate a tu instancia local.</li>
              <li>Abre y ejecuta el script de definición: <code className="text-neon-pink font-semibold">database/schema.sql</code>.</li>
              <li>Ejecuta el script de datos de prueba: <code className="text-neon-pink font-semibold">database/seed.sql</code>.</li>
              <li>Asegúrate de que las credenciales en el archivo <code className="text-neon-cyan font-semibold">backend/.env</code> coincidan con tu servidor MySQL.</li>
              <li>Reinicia el backend ejecutando <code className="text-neon-purple font-semibold">npm run dev</code> en la carpeta de backend.</li>
            </ol>
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs">
            <div className="bg-dark-bg/40 p-3.5 rounded-xl border border-dark-border">
              <span className="text-gray-500 block">Base de Datos Actual</span>
              <span className="text-white font-bold mt-1 block">
                {dbStatus && !dbStatus.fallbackMode ? 'MySQL (Real)' : 'Mock en Memoria (Simulado)'}
              </span>
            </div>
            <div className="bg-dark-bg/40 p-3.5 rounded-xl border border-dark-border">
              <span className="text-gray-500 block">Puerto API Backend</span>
              <span className="text-white font-bold mt-1 block">5000</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
