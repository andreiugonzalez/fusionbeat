import React, { useState, useEffect, useRef } from 'react';
import { Send, Hash, Users, Sparkles } from 'lucide-react';

export default function ChatScreen({ messages, onSendMessage, currentUser }) {
  const [activeChannel, setActiveChannel] = useState('General');
  const [inputText, setInputText] = useState('');
  const chatEndRef = useRef(null);

  const channels = ['General', 'Salsa Room', 'HipHop Beat', 'Breakdance Spot'];

  // Filtrar mensajes por canal activo
  const filteredMessages = messages.filter(m => m.channel === activeChannel);

  // Auto scroll al final cuando hay nuevos mensajes
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChannel]);

  const handleSend = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onSendMessage(inputText, activeChannel);
    setInputText('');

    // Respuesta automatizada simulada para hacer la app viva y dinámica
    setTimeout(() => {
      const responses = [
        "¡Excelente paso! Yo también estoy practicando eso.",
        "Totalmente de acuerdo, el ritmo de esa canción es genial.",
        "¿Vieron el último tutorial de nivel avanzado? Está loquísimo.",
        "¡Nos vemos hoy en la noche en la práctica libre! 🕺🔥"
      ];
      const randomResponse = responses[Math.floor(Math.random() * responses.length)];
      
      // Simular que el bot envía un mensaje a la base de datos local
      onSendMessage(randomResponse, activeChannel, "B-Boy Jey", "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=60");
    }, 2500);
  };

  return (
    <div className="h-[75vh] flex rounded-3xl overflow-hidden border border-dark-border bg-dark-card/30 relative">
      
      {/* Channels Sidebar - Desktop Only */}
      <div className="hidden md:flex flex-col w-56 bg-dark-card border-r border-dark-border p-4 space-y-4">
        <div className="flex items-center space-x-2 px-2 text-xs font-black text-neon-cyan tracking-wider">
          <Users className="w-4 h-4" />
          <span>CANALES DE BAILE</span>
        </div>

        <div className="space-y-1">
          {channels.map((channel) => {
            const isActive = activeChannel === channel;
            return (
              <button
                key={channel}
                onClick={() => setActiveChannel(channel)}
                className={`w-full flex items-center space-x-2 px-3 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-neon-purple/20 text-white border border-neon-purple/20'
                    : 'text-gray-400 hover:text-white hover:bg-white/5'
                }`}
              >
                <Hash className={`w-4 h-4 ${isActive ? 'text-neon-purple' : 'text-gray-500'}`} />
                <span>{channel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Chat Area */}
      <div className="flex-grow flex flex-col h-full bg-dark-card/10">
        
        {/* Chat Header */}
        <div className="h-14 border-b border-dark-border px-6 flex items-center justify-between bg-dark-card/25">
          <div className="flex items-center space-x-2">
            <Hash className="w-5 h-5 text-neon-pink" />
            <span className="font-extrabold text-white text-base">{activeChannel}</span>
          </div>

          <div className="flex items-center space-x-1.5 bg-neon-purple/10 px-3 py-1 rounded-full border border-neon-purple/20 text-xs text-neon-cyan font-bold">
            <Sparkles className="w-3.5 h-3.5 text-neon-cyan" />
            <span>Chat Comunitario</span>
          </div>
        </div>

        {/* Channels bar for mobile (horizontal list) */}
        <div className="md:hidden flex space-x-2 p-2 border-b border-dark-border overflow-x-auto bg-dark-card/20 scrollbar-none">
          {channels.map((channel) => {
            const isActive = activeChannel === channel;
            return (
              <button
                key={channel}
                onClick={() => setActiveChannel(channel)}
                className={`flex-shrink-0 px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all duration-300 border ${
                  isActive
                    ? 'bg-neon-purple/20 text-white border-neon-purple/40'
                    : 'bg-dark-card text-gray-400 border-dark-border/60'
                }`}
              >
                #{channel}
              </button>
            );
          })}
        </div>

        {/* Message Feed */}
        <div className="flex-grow overflow-y-auto p-6 space-y-4">
          {filteredMessages.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center space-y-2">
              <span className="text-gray-500 text-sm font-semibold">Silencio en la pista...</span>
              <p className="text-xs text-gray-400 max-w-xs">¡Sé el primero en enviar un mensaje e iniciar la conversación en #{activeChannel}!</p>
            </div>
          ) : (
            filteredMessages.map((msg, index) => {
              const isMe = msg.sender_name === currentUser?.username;
              return (
                <div
                  key={msg.id || index}
                  className={`flex items-start gap-3 max-w-[85%] sm:max-w-[70%] ${
                    isMe ? 'ml-auto flex-row-reverse' : 'mr-auto'
                  }`}
                >
                  {/* Sender Avatar */}
                  <img
                    src={msg.sender_avatar}
                    alt={msg.sender_name}
                    className="w-8 h-8 rounded-full object-cover shrink-0 border border-white/10"
                  />

                  {/* Message Bubble */}
                  <div className="space-y-1">
                    {/* Sender Name and Time */}
                    <div className={`flex items-center gap-2 text-[10px] text-gray-500 font-bold ${
                      isMe ? 'justify-end' : 'justify-start'
                    }`}>
                      <span className="text-gray-300">{msg.sender_name}</span>
                      <span>
                        {msg.created_at ? new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) : 'Ahora'}
                      </span>
                    </div>

                    {/* Bubble Content */}
                    <div
                      className={`px-4 py-2.5 rounded-2xl text-sm leading-relaxed ${
                        isMe
                          ? 'bg-gradient-to-tr from-neon-purple/80 to-neon-pink/70 text-white rounded-tr-none shadow-[0_4px_12px_rgba(139,92,246,0.15)]'
                          : 'bg-dark-card border border-dark-border text-gray-200 rounded-tl-none'
                      }`}
                    >
                      {msg.content}
                    </div>
                  </div>
                </div>
              );
            })
          )}
          <div ref={chatEndRef} />
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 border-t border-dark-border bg-dark-card/25 flex items-center space-x-3">
          <input
            type="text"
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            placeholder={`Escribe un mensaje en #${activeChannel}...`}
            className="flex-grow bg-dark-bg/60 border border-dark-border/80 rounded-2xl px-5 py-3 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-neon-purple focus:ring-1 focus:ring-neon-purple transition-all duration-300"
          />
          <button
            type="submit"
            className="p-3 rounded-2xl bg-gradient-to-r from-neon-purple to-neon-pink hover:opacity-95 text-white shadow-lg shadow-neon-purple/20 transition-all duration-300 active:scale-95 shrink-0"
          >
            <Send className="w-5 h-5" />
          </button>
        </form>

      </div>
    </div>
  );
}
