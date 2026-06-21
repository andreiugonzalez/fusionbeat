import React from 'react';
import { Flame, Play, Music, Users, Sparkles, Heart } from 'lucide-react';

export default function LandingPage({ onEnterApp }) {
  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 flex flex-col relative overflow-hidden">
      {/* Background Decorative Glows */}
      <div className="absolute top-[-10%] left-[-10%] w-[500px] h-[500px] rounded-full bg-neon-purple/20 blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-[-10%] right-[-10%] w-[500px] h-[500px] rounded-full bg-neon-pink/15 blur-[120px] pointer-events-none"></div>

      {/* Top Navbar */}
      <header className="w-full max-w-7xl mx-auto px-6 py-5 flex items-center justify-between z-10">
        <div className="flex items-center space-x-2">
          <div className="bg-gradient-to-tr from-neon-purple to-neon-pink p-2.5 rounded-xl shadow-lg shadow-neon-purple/20">
            <Music className="w-6 h-6 text-white animate-pulse" />
          </div>
          <span className="text-2xl font-black tracking-wider bg-gradient-to-r from-white via-gray-200 to-neon-cyan bg-clip-text text-transparent">
            FUSION<span className="text-neon-pink">BEAT</span>
          </span>
        </div>
        <button
          onClick={onEnterApp}
          className="px-6 py-2.5 rounded-full font-bold bg-dark-card border border-dark-border text-white hover:border-neon-purple hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300"
        >
          Iniciar App
        </button>
      </header>

      {/* Hero Section */}
      <main className="flex-grow max-w-7xl mx-auto px-6 py-12 lg:py-24 grid lg:grid-cols-2 gap-12 items-center z-10">
        {/* Left Side: Text and CTA */}
        <div className="space-y-8 text-center lg:text-left">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-neon-purple/10 border border-neon-purple/20 text-neon-cyan text-sm font-semibold">
            <Sparkles className="w-4 h-4 text-neon-cyan" />
            <span>Únete a la Revolución del Ritmo</span>
          </div>

          <h1 className="text-5xl md:text-7xl font-black tracking-tight leading-none">
            Siente el ritmo.<br />
            <span className="bg-gradient-to-r from-neon-purple via-neon-pink to-neon-cyan bg-clip-text text-transparent">
              Domina la pista.
            </span>
          </h1>

          <p className="text-gray-400 text-lg md:text-xl max-w-xl mx-auto lg:mx-0 leading-relaxed">
            FusionBeat es la plataforma interactiva definitiva para aprender a bailar. Elige tu estilo favorito, sigue tutoriales paso a paso y comparte tus videos con una vibrante comunidad.
          </p>

          <div className="flex flex-col sm:flex-row justify-center lg:justify-start gap-4 pt-4">
            <button
              onClick={onEnterApp}
              className="px-8 py-4 rounded-2xl font-extrabold text-white bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-95 shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(236,72,153,0.6)] transform hover:scale-[1.02] transition-all duration-300 flex items-center justify-center space-x-3 text-lg"
            >
              <span>Entrar a la Plataforma</span>
              <Play className="w-5 h-5 fill-white text-white" />
            </button>
            <a
              href="#features"
              className="px-8 py-4 rounded-2xl font-bold bg-dark-card/60 hover:bg-dark-card border border-dark-border text-gray-300 hover:text-white transition-all duration-300 flex items-center justify-center"
            >
              Conocer más
            </a>
          </div>

          {/* Quick Metrics */}
          <div className="grid grid-cols-3 gap-6 pt-8 border-t border-dark-border max-w-md mx-auto lg:mx-0">
            <div>
              <div className="text-2xl md:text-3xl font-black text-white">10K+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Bailarines</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-neon-purple">500+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Tutoriales</div>
            </div>
            <div>
              <div className="text-2xl md:text-3xl font-black text-neon-cyan">50+</div>
              <div className="text-xs text-gray-500 uppercase tracking-widest mt-1">Retos al Mes</div>
            </div>
          </div>
        </div>

        {/* Right Side: Dynamic Premium App Mockup */}
        <div className="relative flex justify-center items-center">
          {/* Outer glowing ring */}
          <div className="absolute w-[350px] h-[350px] rounded-full bg-gradient-to-tr from-neon-purple to-neon-pink opacity-20 blur-[60px] animate-pulse"></div>

          {/* Device Mockup */}
          <div className="w-[310px] h-[610px] rounded-[48px] p-3.5 bg-zinc-900 border-4 border-zinc-700 shadow-2xl relative z-10 flex flex-col overflow-hidden">
            {/* Screen Notch */}
            <div className="absolute top-0 left-1/2 transform -translate-x-1/2 w-32 h-6 bg-zinc-950 rounded-b-2xl z-20 flex items-center justify-center">
              <div className="w-12 h-1 bg-zinc-800 rounded-full"></div>
            </div>

            {/* Screen Content Mockup */}
            <div className="flex-grow bg-[#0B0F19] rounded-[36px] overflow-hidden flex flex-col relative pt-8 pb-4 px-4 text-left">
              {/* Header inside mockup */}
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-gray-400">FusionBeat Live</span>
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping"></span>
              </div>

              {/* Feed Card Preview */}
              <div className="flex-grow relative rounded-2xl overflow-hidden group shadow-lg">
                {/* Background dancer mockup image */}
                <img
                  src="https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=400&q=80"
                  alt="Dancer preview"
                  className="absolute inset-0 w-full h-full object-cover brightness-[0.7]"
                />

                {/* Glass controls inside mockup */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent flex flex-col justify-end p-3">
                  <div className="flex items-center space-x-2 mb-2">
                    <div className="w-6 h-6 rounded-full bg-neon-purple p-0.5">
                      <div className="w-full h-full rounded-full bg-black flex items-center justify-center text-[10px] font-black text-neon-pink">F</div>
                    </div>
                    <div>
                      <h4 className="text-xs font-bold text-white">Alex Rivera</h4>
                      <p className="text-[10px] text-gray-400">Breakdance Style</p>
                    </div>
                  </div>
                  <p className="text-[10px] text-gray-300 line-clamp-2">
                    Practicando el freeze nocturno bajo las luces neon ⚡🕺 #dance #breakdance
                  </p>
                </div>

                {/* Floating Heart Icon */}
                <div className="absolute right-3 bottom-12 flex flex-col items-center space-y-3">
                  <div className="w-8 h-8 rounded-full bg-black/40 backdrop-blur-md flex items-center justify-center border border-white/10">
                    <Heart className="w-4 h-4 text-neon-pink fill-neon-pink" />
                  </div>
                  <span className="text-[10px] text-white font-bold">1.2K</span>
                </div>
              </div>

              {/* Bottom Play Button Overlay in Mockup */}
              <div className="mt-3 py-2 px-3 bg-neon-purple/20 border border-neon-purple/30 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] text-neon-cyan font-bold">PRÓXIMA CLASE</div>
                  <div className="text-xs font-bold text-white">Salsa Casino Básico</div>
                </div>
                <div className="w-7 h-7 rounded-full bg-neon-pink flex items-center justify-center text-white cursor-pointer hover:scale-105 transition">
                  <Play className="w-3.5 h-3.5 fill-white" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-20 border-t border-dark-border bg-dark-card/20 z-10">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center space-y-4 max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-extrabold text-white">
              Todo lo que necesitas para bailar
            </h2>
            <p className="text-gray-400">
              Diseñado tanto para quienes dan sus primeros pasos como para bailarines experimentados.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="p-8 rounded-3xl bg-dark-card/40 border border-dark-border/60 hover:border-neon-purple/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-neon-purple/10 border border-neon-purple/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Flame className="w-6 h-6 text-neon-purple" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Categorías Musicales</h3>
              <p className="text-gray-400">
                Filtra instantáneamente por tu género preferido: Salsa, Hip Hop, Breakdance, Bachata o Electro.
              </p>
            </div>

            {/* Card 2 */}
            <div className="p-8 rounded-3xl bg-dark-card/40 border border-dark-border/60 hover:border-neon-pink/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-neon-pink/10 border border-neon-pink/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Play className="w-6 h-6 text-neon-pink" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Tutoriales Paso a Paso</h3>
              <p className="text-gray-400">
                Aprende técnicas, giros y movimientos explicados a detalle por instructores de la comunidad.
              </p>
            </div>

            {/* Card 3 */}
            <div className="p-8 rounded-3xl bg-dark-card/40 border border-dark-border/60 hover:border-neon-cyan/50 transition-all duration-300 group">
              <div className="w-12 h-12 rounded-2xl bg-neon-cyan/10 border border-neon-cyan/20 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="w-6 h-6 text-neon-cyan" />
              </div>
              <h3 className="text-xl font-bold text-white mb-3">Comunidad Vibrante</h3>
              <p className="text-gray-400">
                Comparte tus coreografías libres, inspira a otros, da likes y chatea en tiempo real con la comunidad.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-8 text-center text-gray-500 border-t border-dark-border text-sm">
        <p>© {new Date().getFullYear()} FusionBeat. Todos los derechos reservados. Ritmo, Estilo y Comunidad.</p>
      </footer>
    </div>
  );
}
