import React, { useState, useRef, useEffect } from 'react';
import { X, Heart, MessageCircle, Share2, Play, Volume2, VolumeX, ShieldAlert } from 'lucide-react';

export default function VideoPlayer({ video, onClose, onLike }) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(video.likes_count);
  const [playing, setPlaying] = useState(true);
  const [muted, setMuted] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const videoRef = useRef(null);

  useEffect(() => {
    // Intentar reproducir el video de forma automática (silenciado por políticas del navegador)
    if (videoRef.current) {
      videoRef.current.play().catch(err => {
        console.warn('La reproducción automática fue bloqueada, requiere interacción previa.', err);
        setPlaying(false);
      });
    }
  }, [video]);

  const handlePlayPause = () => {
    if (!videoRef.current) return;
    if (playing) {
      videoRef.current.pause();
      setPlaying(false);
    } else {
      videoRef.current.play().catch(() => setPlaying(false));
      setPlaying(true);
    }
  };

  const handleMuteToggle = (e) => {
    e.stopPropagation(); // Evitar pausar al mutear
    if (!videoRef.current) return;
    videoRef.current.muted = !muted;
    setMuted(!muted);
  };

  const handleLike = (e) => {
    e.stopPropagation();
    if (liked) return; // Permitir 1 like por sesión de visualización
    setLiked(true);
    setLikesCount(prev => prev + 1);
    onLike(video.id);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    navigator.clipboard.writeText(window.location.href);
    alert('¡Enlace del video copiado al portapapeles!');
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-md flex items-center justify-center p-0 md:p-4">
      {/* Outer Click Close (Desktop only) */}
      <div className="absolute inset-0 cursor-default" onClick={onClose}></div>

      {/* Close button - Top Right */}
      <button
        onClick={onClose}
        className="absolute top-4 right-4 z-50 p-2.5 rounded-full bg-black/60 border border-white/10 text-white hover:bg-neon-pink/20 hover:border-neon-pink transition-all duration-300"
      >
        <X className="w-6 h-6" />
      </button>

      {/* Video Container (Phone Aspect Ratio) */}
      <div
        className="relative w-full max-w-[420px] h-full md:h-[85vh] bg-zinc-950 rounded-none md:rounded-3xl overflow-hidden shadow-2xl border-0 md:border border-dark-border flex flex-col justify-between"
        onClick={handlePlayPause}
      >
        {/* HTML5 Video Element */}
        {!videoError ? (
          <video
            ref={videoRef}
            src={video.video_url}
            className="absolute inset-0 w-full h-full object-cover"
            loop
            muted={muted}
            playsInline
            onError={() => setVideoError(true)}
          />
        ) : (
          <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center space-y-4 bg-zinc-900">
            <ShieldAlert className="w-12 h-12 text-neon-pink" />
            <div>
              <h4 className="font-extrabold text-white text-base">Error al cargar video</h4>
              <p className="text-gray-400 text-xs mt-1">Este video demostrativo no está disponible. Puedes presionar en dar me gusta o interactuar.</p>
            </div>
          </div>
        )}

        {/* Top Header Controls (Mute button & difficulty badge) */}
        <div className="absolute top-4 left-4 right-4 flex items-center z-20 pointer-events-none gap-3">
          <button
            onClick={handleMuteToggle}
            className="p-2 rounded-full bg-black/50 border border-white/10 text-white pointer-events-auto hover:bg-black/70"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>

          <div className="flex gap-2">
            <span className={`text-[10px] font-black uppercase px-2 py-0.5 rounded pointer-events-auto ${
              video.type === 'tutorial' ? 'bg-neon-cyan text-black' : 'bg-neon-pink text-white'
            }`}>
              {video.type === 'tutorial' ? 'Tutorial' : 'Comunidad'}
            </span>
            {video.type === 'tutorial' && (
              <span className="text-[10px] font-black uppercase bg-black/60 text-yellow-400 px-2 py-0.5 rounded border border-yellow-400/20 pointer-events-auto">
                {video.difficulty}
              </span>
            )}
          </div>
        </div>

        {/* Centered Play Icon Overlay on Pause */}
        {!playing && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/20 pointer-events-none">
            <div className="w-16 h-16 rounded-full bg-black/60 flex items-center justify-center text-white scale-100 animate-ping">
              <Play className="w-8 h-8 fill-white ml-1" />
            </div>
          </div>
        )}

        {/* Sidebar Interactions Overlay */}
        <div className="absolute right-4 bottom-24 flex flex-col items-center space-y-6 z-20">
          
          {/* Like Button */}
          <button
            onClick={handleLike}
            className="flex flex-col items-center space-y-1 group"
          >
            <div className={`w-12 h-12 rounded-full backdrop-blur-md border flex items-center justify-center transition-all duration-300 ${
              liked
                ? 'bg-neon-pink/30 border-neon-pink text-neon-pink scale-110 shadow-[0_0_15px_rgba(236,72,153,0.4)]'
                : 'bg-black/40 border-white/10 text-white hover:border-neon-pink hover:text-neon-pink'
            }`}>
              <Heart className={`w-5 h-5 ${liked ? 'fill-neon-pink animate-pulse' : ''}`} />
            </div>
            <span className="text-xs font-bold text-white shadow-sm drop-shadow">{likesCount}</span>
          </button>

          {/* Comments Button */}
          <button
            onClick={(e) => { e.stopPropagation(); alert('Sección de comentarios en desarrollo.'); }}
            className="flex flex-col items-center space-y-1 group"
          >
            <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:border-neon-purple hover:text-neon-purple transition-all duration-300">
              <MessageCircle className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white shadow-sm drop-shadow">
              {video.type === 'tutorial' ? '12' : '45'}
            </span>
          </button>

          {/* Share Button */}
          <button
            onClick={handleShare}
            className="flex flex-col items-center space-y-1 group"
          >
            <div className="w-12 h-12 rounded-full bg-black/40 backdrop-blur-md border border-white/10 text-white flex items-center justify-center hover:border-neon-cyan hover:text-neon-cyan transition-all duration-300">
              <Share2 className="w-5 h-5" />
            </div>
            <span className="text-xs font-bold text-white shadow-sm drop-shadow">Compartir</span>
          </button>
        </div>

        {/* Bottom Details Overlay */}
        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent p-6 pt-16 z-10 pointer-events-none">
          <div className="space-y-3 pointer-events-auto">
            {/* Creator Row */}
            <div className="flex items-center space-x-2.5">
              <img
                src={video.creator_avatar}
                alt={video.creator_name}
                className="w-9 h-9 rounded-full object-cover border-2 border-neon-purple/80"
              />
              <div>
                <h4 className="font-extrabold text-sm text-white">{video.creator_name}</h4>
                <p className="text-[10px] text-neon-cyan font-bold uppercase tracking-wider">Creador FusionBeat</p>
              </div>
            </div>

            {/* Video Title and Caption */}
            <div className="space-y-1">
              <h3 className="font-black text-white text-base leading-tight">
                {video.title}
              </h3>
              <p className="text-gray-300 text-xs line-clamp-3 leading-relaxed">
                {video.description}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
