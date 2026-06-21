import React, { useState, useEffect } from 'react';
import { Flame, Zap, Heart, Activity, Play, Star, Plus, ThumbsUp, Filter, BookOpen } from 'lucide-react';
import VideoPlayer from './VideoPlayer';

// Mapeo de strings de iconos a componentes Lucide
const iconMap = {
  Flame: Flame,
  Zap: Zap,
  Heart: Heart,
  Activity: Activity,
  Dribbble: ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <path d="M8.56 2.75c4.37 6.03 6.02 9.42 8.03 17.72m2.54-15.38c-3.72 4.35-8.94 5.66-16.88 5.85m19.5 1.9c-3.5-.49-11.05 1-11.6 8.56" />
    </svg>
  )
};

export default function FusionBeatDashboard({ categories, videos, onLikeVideo, activeCategory, setActiveCategory, activeType, setActiveType }) {
  const [selectedVideo, setSelectedVideo] = useState(null);

  // Filtrar videos en el frontend para evitar demoras, aunque provengan del backend
  const filteredVideos = videos.filter(video => {
    const categoryMatch = !activeCategory || video.category_id === activeCategory;
    const typeMatch = !activeType || video.type === activeType;
    return categoryMatch && typeMatch;
  });

  return (
    <div className="space-y-8 pb-10">
      
      {/* Hero Welcome Message */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-white">Explora la Pista</h1>
          <p className="text-gray-400 text-sm mt-1">Elige una categoría de música y accede a videos de la comunidad o tutoriales guiados.</p>
        </div>

        {/* Filters Summary Badge */}
        <div className="flex items-center space-x-2 bg-dark-card border border-dark-border px-4 py-2 rounded-2xl text-xs">
          <Filter className="w-4 h-4 text-neon-cyan" />
          <span className="text-gray-300 font-bold">Mostrando:</span>
          <span className="text-white bg-neon-purple/20 px-2 py-0.5 rounded-md font-semibold capitalize">
            {activeType === 'tutorial' ? 'Tutoriales' : activeType === 'libre' ? 'Videos Libres' : 'Todos'}
          </span>
          {activeCategory && (
            <>
              <span className="text-gray-500">•</span>
              <span className="text-white bg-neon-pink/20 px-2 py-0.5 rounded-md font-semibold">
                {categories.find(c => c.id === activeCategory)?.name}
              </span>
            </>
          )}
        </div>
      </div>

      {/* Music Categories Horizontal Scroll */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-300">Estilos de Música</h2>
          {activeCategory && (
            <button
              onClick={() => setActiveCategory(null)}
              className="text-xs font-semibold text-neon-cyan hover:underline"
            >
              Limpiar filtro
            </button>
          )}
        </div>
        <div className="flex space-x-4 overflow-x-auto pb-4 scroll-smooth scrollbar-thin">
          {categories.map((category) => {
            const IconComponent = iconMap[category.icon] || Flame;
            const isSelected = activeCategory === category.id;
            return (
              <button
                key={category.id}
                onClick={() => setActiveCategory(isSelected ? null : category.id)}
                className={`flex-shrink-0 w-44 rounded-2xl overflow-hidden border transition-all duration-300 text-left relative group ${
                  isSelected
                    ? 'border-neon-purple shadow-[0_0_20px_rgba(139,92,246,0.3)] ring-1 ring-neon-purple'
                    : 'border-dark-border/80 hover:border-white/20'
                }`}
              >
                {/* Cover Image Background */}
                <div className="h-28 w-full relative">
                  <img
                    src={category.cover_image}
                    alt={category.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 brightness-[0.7]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-zinc-950/20 to-transparent"></div>
                  
                  {/* Floating Icon */}
                  <div className={`absolute top-3 right-3 p-1.5 rounded-xl backdrop-blur-md border ${
                    isSelected 
                      ? 'bg-neon-purple/40 border-neon-purple/50 text-white' 
                      : 'bg-black/40 border-white/10 text-neon-cyan'
                  }`}>
                    <IconComponent className="w-4 h-4" />
                  </div>
                </div>

                {/* Category Info */}
                <div className="p-3 bg-dark-card">
                  <h3 className="font-bold text-sm text-white">{category.name}</h3>
                  <p className="text-[10px] text-gray-400 line-clamp-2 mt-1 font-medium">{category.description}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Tabs Filter (Community Videos / Step-by-Step Tutorials) */}
      <div className="flex border-b border-dark-border">
        <button
          onClick={() => setActiveType(null)}
          className={`flex-grow sm:flex-initial px-6 py-3.5 font-extrabold text-sm border-b-2 transition-all duration-300 ${
            activeType === null
              ? 'border-neon-purple text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          Todo el Contenido
        </button>
        <button
          onClick={() => setActiveType('libre')}
          className={`flex-grow sm:flex-initial px-6 py-3.5 font-extrabold text-sm border-b-2 transition-all duration-300 flex items-center justify-center space-x-2 ${
            activeType === 'libre'
              ? 'border-neon-pink text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <Play className="w-4 h-4 text-neon-pink fill-neon-pink/10" />
          <span>Comunidad (Libre)</span>
        </button>
        <button
          onClick={() => setActiveType('tutorial')}
          className={`flex-grow sm:flex-initial px-6 py-3.5 font-extrabold text-sm border-b-2 transition-all duration-300 flex items-center justify-center space-x-2 ${
            activeType === 'tutorial'
              ? 'border-neon-cyan text-white'
              : 'border-transparent text-gray-400 hover:text-white'
          }`}
        >
          <BookOpen className="w-4 h-4 text-neon-cyan" />
          <span>Tutoriales Guiados</span>
        </button>
      </div>

      {/* Videos List Grid */}
      {filteredVideos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-16 text-center space-y-4 rounded-3xl bg-dark-card/20 border border-dark-border/40">
          <div className="p-4 rounded-2xl bg-dark-card border border-dark-border text-gray-500">
            <Play className="w-8 h-8" />
          </div>
          <div>
            <h3 className="font-extrabold text-white">No se hallaron videos</h3>
            <p className="text-gray-400 text-sm mt-1">Prueba seleccionando otra categoría o tipo de filtro.</p>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredVideos.map((video) => (
            <div
              key={video.id}
              className="rounded-2xl overflow-hidden border border-dark-border/80 bg-dark-card flex flex-col glass-card-hover group relative cursor-pointer"
              onClick={() => setSelectedVideo(video)}
            >
              {/* Thumbnail Container */}
              {/* Thumbnail Container */}
              <div 
                className="h-48 w-full relative overflow-hidden bg-zinc-950"
                onPointerEnter={(e) => {
                  const videoEl = e.currentTarget.querySelector('video');
                  const playBtn = e.currentTarget.querySelector('.play-btn-overlay');
                  if (videoEl) {
                    videoEl.play().catch(() => {});
                  }
                  if (playBtn) {
                    playBtn.style.opacity = 0;
                  }
                }}
                onPointerLeave={(e) => {
                  const videoEl = e.currentTarget.querySelector('video');
                  const playBtn = e.currentTarget.querySelector('.play-btn-overlay');
                  if (videoEl) {
                    videoEl.pause();
                    videoEl.currentTime = 0.1;
                  }
                  if (playBtn) {
                    playBtn.style.opacity = '';
                  }
                }}
              >
                {/* Video serves as thumbnail (paused at 0.1s) and plays on hover */}
                <video
                  src={`${video.video_url}#t=0.1`}
                  preload="metadata"
                  muted
                  loop
                  playsInline
                  className="w-full h-full object-cover absolute inset-0 group-hover:scale-105 transition-transform duration-500 brightness-[0.7] z-10"
                />

                {/* Play Button Overlay */}
                <div className="play-btn-overlay absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-opacity duration-300 pointer-events-none z-20">
                  <div className="w-12 h-12 rounded-full bg-neon-purple flex items-center justify-center text-white shadow-lg shadow-neon-purple/40 scale-90 group-hover:scale-100 transition-transform duration-300">
                    <Play className="w-5 h-5 fill-white text-white ml-0.5" />
                  </div>
                </div>

                {/* Video Duration Badge or Type Badge */}
                <div className="absolute bottom-3 left-3 flex gap-2 z-30 pointer-events-none">
                  <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded ${
                    video.type === 'tutorial' 
                      ? 'bg-neon-cyan text-black' 
                      : 'bg-neon-pink text-white'
                  }`}>
                    {video.type === 'tutorial' ? 'Tutorial' : 'Comunidad'}
                  </span>

                  {video.type === 'tutorial' && (
                    <span className="text-[10px] font-black uppercase bg-black/60 text-yellow-400 px-2 py-0.5 rounded border border-yellow-400/20">
                      {video.difficulty}
                    </span>
                  )}
                </div>
              </div>

              {/* Video Info */}
              <div className="p-4 flex-grow flex flex-col justify-between">
                <div>
                  <h3 className="font-extrabold text-sm text-white line-clamp-1 group-hover:text-neon-purple transition-colors">
                    {video.title}
                  </h3>
                  <p className="text-xs text-gray-400 line-clamp-2 mt-1 leading-relaxed">
                    {video.description}
                  </p>
                </div>

                {/* Creator & Likes row */}
                <div className="flex items-center justify-between border-t border-dark-border/60 mt-3 pt-3">
                  <div className="flex items-center space-x-2">
                    <img
                      src={video.creator_avatar}
                      alt={video.creator_name}
                      className="w-6 h-6 rounded-full object-cover border border-white/10"
                    />
                    <span className="text-xs text-gray-300 font-bold truncate max-w-[100px]">
                      {video.creator_name}
                    </span>
                  </div>

                  <div className="flex items-center space-x-1.5 text-xs text-gray-400 font-bold">
                    <ThumbsUp className="w-3.5 h-3.5 text-neon-pink" />
                    <span>{video.likes_count}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal/FullScreen Vertical Video Player */}
      {selectedVideo && (
        <VideoPlayer
          video={selectedVideo}
          onClose={() => setSelectedVideo(null)}
          onLike={onLikeVideo}
        />
      )}

    </div>
  );
}
