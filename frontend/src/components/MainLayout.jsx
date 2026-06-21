import React from 'react';
import { Music, MessageSquare, Settings, User, Database, AlertCircle } from 'lucide-react';

export default function MainLayout({ children, activeTab, setActiveTab, user, dbStatus }) {
  const menuItems = [
    { id: 'fusionbeat', label: 'FusionBeat', icon: Music },
    { id: 'chat', label: 'Chat', icon: MessageSquare },
    { id: 'profile', label: 'Perfil', icon: User },
    { id: 'settings', label: 'Ajustes', icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-dark-bg text-gray-100 flex flex-col lg:flex-row">

      {/* Sidebar - Desktop Only */}
      <aside className="hidden lg:flex flex-col w-64 bg-dark-card border-r border-dark-border py-6 px-4 shrink-0 z-20">
        {/* Brand */}
        <div className="flex items-center space-x-2 px-3 mb-10">
          <div className="bg-gradient-to-tr from-neon-purple to-neon-pink p-2 rounded-lg shadow-lg">
            <Music className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-black tracking-wider bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
            FUSION<span className="text-neon-pink">BEAT</span>
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-2 flex-grow">
          {menuItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center space-x-4 px-4 py-3.5 rounded-xl font-bold transition-all duration-300 text-left ${isActive
                  ? 'bg-gradient-to-r from-neon-purple/20 to-neon-pink/10 border border-neon-purple/30 text-white shadow-[0_0_15px_rgba(139,92,246,0.15)]'
                  : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
                  }`}
              >
                <Icon className={`w-5 h-5 ${isActive ? 'text-neon-purple' : 'text-gray-400'}`} />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Database Status Widget */}
        <div className="mt-auto p-4 rounded-2xl bg-dark-bg/60 border border-dark-border/80 text-xs space-y-3">
          <div className="flex items-center space-x-2 font-bold">
            <Database className="w-4 h-4 text-neon-cyan animate-pulse" />
            <span>ESTADO DB</span>
          </div>
          {dbStatus && !dbStatus.fallbackMode ? (
            <div className="flex items-center space-x-1.5 text-green-400 font-semibold">
              <span className="w-2 h-2 rounded-full bg-green-400"></span>
              <span>MySQL Conectado</span>
            </div>
          ) : (
            <div className="flex flex-col space-y-1">
              <div className="flex items-center space-x-1.5 text-amber-400 font-semibold">
                <span className="w-2 h-2 rounded-full bg-amber-400 animate-ping"></span>
                <span>Modo Local (Mock)</span>
              </div>
              <span className="text-[10px] text-gray-500 block leading-tight">
                Instrucciones SQL disponibles en /database
              </span>
            </div>
          )}
        </div>
      </aside>

      {/* Top Header - Mobile and Desktop */}
      <div className="flex-grow flex flex-col min-h-0 w-full overflow-hidden">
        <header className="h-16 border-b border-dark-border bg-dark-card/50 backdrop-blur-md flex items-center justify-between px-6 z-10 sticky top-0 shrink-0">

          {/* Logo on Mobile */}
          <div className="flex items-center space-x-2 lg:hidden">
            <div className="bg-gradient-to-tr from-neon-purple to-neon-pink p-1.5 rounded-md shadow-md">
              <Music className="w-4 h-4 text-white" />
            </div>
            <span className="text-lg font-black tracking-wider text-white">
              FUSION<span className="text-neon-pink">BEAT</span>
            </span>
          </div>



          {/* User profile widget */}
          <div className="flex items-center space-x-3">
            <div className="text-right hidden sm:block">
              <div className="text-xs font-bold text-white">{user?.username || 'Invitado'}</div>
              <div className="text-[10px] text-neon-cyan font-bold">{user?.points || 0} Puntos</div>
            </div>
            <img
              src={user?.avatar || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=60'}
              alt="Avatar"
              className="w-9 h-9 rounded-full border-2 border-neon-purple/50 object-cover shadow-[0_0_8px_rgba(139,92,246,0.3)]"
            />
          </div>
        </header>

        {/* Content Body */}
        <main className="flex-grow p-4 md:p-8 overflow-y-auto pb-24 lg:pb-8">
          <div className="max-w-6xl mx-auto">
            {children}
          </div>
        </main>
      </div>

      {/* Bottom Navbar - Mobile Only */}
      <nav className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-dark-card/90 backdrop-blur-lg border-t border-dark-border flex items-center justify-around z-20 px-2">
        {menuItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center w-16 h-full transition-all duration-300 ${isActive ? 'text-neon-purple' : 'text-gray-400'
                }`}
            >
              <div className={`p-1.5 rounded-xl transition ${isActive ? 'bg-neon-purple/10 border border-neon-purple/20' : 'border border-transparent'}`}>
                <Icon className="w-5 h-5" />
              </div>
              <span className="text-[9px] font-bold mt-1 tracking-wider uppercase">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </div>
  );
}
