import React, { useState } from 'react';
import { User, Award, Flame, Star, Edit3, Save, Check, Upload, Play } from 'lucide-react';

export default function ProfileScreen({ user, onUpdateProfile }) {
  const [isEditing, setIsEditing] = useState(false);
  const [username, setUsername] = useState(user?.username || '');
  const [bio, setBio] = useState(user?.bio || '');
  const [danceLevel, setDanceLevel] = useState(user?.dance_level || 'Principiante');
  const [isSaved, setIsSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    onUpdateProfile(username, bio, danceLevel);
    setIsEditing(false);
    setIsSaved(true);
    setTimeout(() => setIsSaved(false), 2000);
  };

  // Mock videos subidos por el usuario
  const userVideos = [
    { id: 101, title: 'Práctica de Vueltas de Salsa', views: '240', thumbnail: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=300&q=80' },
    { id: 102, title: 'Intento de Baby Freeze Breakdance', views: '189', thumbnail: 'https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?w=300&q=80' }
  ];

  return (
    <div className="space-y-8">
      {/* Profile Overview Card */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden">
        {/* Background neon blur */}
        <div className="absolute top-[-30%] right-[-10%] w-64 h-64 rounded-full bg-neon-purple/20 blur-[60px] pointer-events-none"></div>

        <div className="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
          {/* Avatar */}
          <div className="relative">
            <img
              src={user?.avatar}
              alt="Avatar"
              className="w-28 h-28 rounded-full object-cover border-4 border-neon-purple shadow-xl shadow-neon-purple/20"
            />
            <div className="absolute bottom-1 right-1 bg-neon-pink p-2 rounded-full border-2 border-dark-card text-white">
              <Flame className="w-4 h-4 fill-white" />
            </div>
          </div>

          {/* Details / Edit Form */}
          <div className="flex-grow space-y-4 text-center md:text-left w-full">
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <div>
                <h2 className="text-2xl font-black text-white">{user?.username}</h2>
                <div className="flex items-center justify-center md:justify-start space-x-2 mt-1">
                  <span className="text-xs font-black uppercase bg-neon-cyan/20 text-neon-cyan px-2.5 py-0.5 rounded-full border border-neon-cyan/20">
                    Nivel: {user?.dance_level}
                  </span>
                  <span className="text-xs font-bold text-gray-400">•</span>
                  <span className="text-xs font-black text-neon-pink">{user?.points} Puntos de Fusión</span>
                </div>
              </div>

              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-5 py-2 rounded-xl text-xs font-bold bg-dark-card hover:bg-dark-border border border-dark-border text-white flex items-center space-x-2 transition"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  <span>Editar Perfil</span>
                </button>
              ) : null}
            </div>

            {!isEditing ? (
              <p className="text-gray-400 text-sm max-w-xl leading-relaxed">
                {user?.bio || 'Este bailarín aún no ha añadido una biografía en su perfil de FusionBeat.'}
              </p>
            ) : (
              <form onSubmit={handleSave} className="space-y-4 pt-2">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nombre de Usuario</label>
                    <input
                      type="text"
                      value={username}
                      onChange={(e) => setUsername(e.target.value)}
                      className="w-full bg-dark-bg/60 border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition"
                      required
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Nivel de Baile</label>
                    <select
                      value={danceLevel}
                      onChange={(e) => setDanceLevel(e.target.value)}
                      className="w-full bg-dark-bg/60 border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition"
                    >
                      <option value="Principiante">Principiante</option>
                      <option value="Intermedio">Intermedio</option>
                      <option value="Avanzado">Avanzado</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="text-xs font-bold text-gray-400 uppercase tracking-wider">Biografía</label>
                  <textarea
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    rows={3}
                    className="w-full bg-dark-bg/60 border border-dark-border rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition resize-none"
                    placeholder="Cuéntanos más sobre ti y tu pasión por el baile..."
                  />
                </div>

                <div className="flex space-x-2 justify-end">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-dark-card border border-dark-border text-gray-400 hover:text-white transition"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-neon-purple to-neon-pink text-white flex items-center space-x-2 hover:opacity-95 shadow-md transition"
                  >
                    <Save className="w-3.5 h-3.5" />
                    <span>Guardar Cambios</span>
                  </button>
                </div>
              </form>
            )}

            {isSaved && (
              <div className="flex items-center space-x-2 text-green-400 text-xs font-semibold animate-pulse mt-2">
                <Check className="w-4 h-4" />
                <span>¡Perfil guardado correctamente!</span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Profile Metrics Row */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="p-6 rounded-3xl bg-dark-card/50 border border-dark-border/80 flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-neon-purple/10 border border-neon-purple/20 text-neon-purple">
            <User className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">142</div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Seguidores</div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card/50 border border-dark-border/80 flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/20 text-neon-cyan">
            <Award className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">8</div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Clases Completas</div>
          </div>
        </div>

        <div className="p-6 rounded-3xl bg-dark-card/50 border border-dark-border/80 flex items-center space-x-4">
          <div className="p-3 rounded-2xl bg-neon-pink/10 border border-neon-pink/20 text-neon-pink">
            <Flame className="w-6 h-6" />
          </div>
          <div>
            <div className="text-2xl font-black text-white">4 Semanas</div>
            <div className="text-xs text-gray-400 font-bold uppercase tracking-wider mt-0.5">Racha Activa</div>
          </div>
        </div>
      </div>

      {/* Videos uploaded section */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h2 className="text-lg font-bold text-gray-300">Mis Videos Subidos</h2>
          <button
            onClick={() => alert('Simulador de Carga: Tu dispositivo móvil se conectará a la cámara.')}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-neon-purple to-neon-pink text-white flex items-center space-x-2 hover:opacity-95 shadow-md shadow-neon-purple/15 transition-all"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Subir Baile</span>
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {userVideos.map((video) => (
            <div
              key={video.id}
              className="rounded-2xl overflow-hidden border border-dark-border bg-dark-card group relative cursor-pointer glass-card-hover"
              onClick={() => alert(`Abriendo práctica: "${video.title}"`)}
            >
              <div className="h-40 relative">
                <img
                  src={video.thumbnail}
                  alt={video.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-300 brightness-[0.7]"
                />
                <div className="absolute inset-0 flex items-center justify-center bg-black/20">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/20">
                    <Play className="w-4 h-4 fill-white ml-0.5" />
                  </div>
                </div>
              </div>
              <div className="p-3">
                <h3 className="text-xs font-bold text-white line-clamp-1">{video.title}</h3>
                <p className="text-[10px] text-gray-400 mt-0.5">{video.views} visualizaciones</p>
              </div>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
