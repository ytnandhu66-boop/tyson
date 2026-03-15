
import React, { useState, useEffect, useRef } from 'react';

const ValentineHome: React.FC = () => {
  const [noPos, setNoPos] = useState({ top: 'auto', left: 'auto', position: 'static' as const });
  const [accepted, setAccepted] = useState(false);
  
  // Audio refs to avoid recreating audio objects
  const moveSound = useRef<HTMLAudioElement | null>(null);
  const successSound = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    // Initialize audio objects
    // A soft pop/whoosh for when the "No" button escapes
    moveSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2571/2571-preview.mp3');
    moveSound.current.volume = 0.4;
    
    // A magical sparkle/chime for when "Yes" is clicked
    successSound.current = new Audio('https://assets.mixkit.co/active_storage/sfx/2013/2013-preview.mp3');
    successSound.current.volume = 0.6;
  }, []);

  const playMoveSound = () => {
    if (moveSound.current) {
      moveSound.current.currentTime = 0;
      moveSound.current.play().catch(e => console.log("Audio play blocked until user interaction", e));
    }
  };

  const playSuccessSound = () => {
    if (successSound.current) {
      successSound.current.currentTime = 0;
      successSound.current.play().catch(e => console.log("Audio play blocked", e));
    }
  };

  const handleNoHover = () => {
    playMoveSound();
    const randomX = Math.floor(Math.random() * (window.innerWidth - 120));
    const randomY = Math.floor(Math.random() * (window.innerHeight - 60));
    setNoPos({
      top: `${randomY}px`,
      left: `${randomX}px`,
      position: 'fixed'
    });
  };

  const handleYesClick = () => {
    playSuccessSound();
    setAccepted(true);
  };

  if (accepted) {
    return (
      <div className="flex flex-col items-center justify-center text-center space-y-8 animate-in fade-in zoom-in duration-700 max-w-2xl mx-auto px-4">
        <div className="text-7xl animate-bounce">💖</div>
        
        <div className="space-y-4">
          <h2 className="text-4xl md:text-6xl font-romantic text-pink-600">Yay! I love you! 💕</h2>
          <p className="text-gray-500 italic text-lg">My heart is so full...</p>
        </div>

        <div className="bg-white/50 backdrop-blur-sm p-8 rounded-3xl border border-pink-100 shadow-inner relative overflow-hidden group">
          <div className="absolute -top-10 -left-10 text-pink-100 text-9xl opacity-20 group-hover:scale-110 transition-transform duration-1000">♥</div>
          <div className="absolute -bottom-10 -right-10 text-pink-100 text-9xl opacity-20 group-hover:scale-110 transition-transform duration-1000">♥</div>
          
          <div className="relative z-10 font-romantic text-2xl md:text-3xl text-pink-700 leading-relaxed space-y-2">
            <p>In your eyes, I found my home,</p>
            <p>In your heart, I'm not alone.</p>
            <p>A thousand suns could never shine,</p>
            <p>As bright as when you said, "Be mine".</p>
          </div>
        </div>

        <div className="max-w-md w-full overflow-hidden rounded-3xl shadow-2xl border-4 border-white transform hover:scale-105 transition-transform duration-500">
          <img 
            src="https://images.unsplash.com/photo-1518199266791-5375a83190b7?auto=format&fit=crop&q=80&w=800" 
            alt="Hearts and Love" 
            className="w-full h-auto"
          />
        </div>

        <p className="font-romantic text-2xl text-pink-400 mt-8">Forever & Always yours.</p>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center space-y-12 py-10 w-full">
      <div className="relative">
        <span className="text-9xl animate-float block drop-shadow-xl">💝</span>
        <div className="absolute -top-4 -right-4 bg-pink-500 text-white text-sm px-3 py-1 rounded-full rotate-12 shadow-lg font-bold">
          Be Mine?
        </div>
      </div>
      
      <h1 className="text-5xl md:text-7xl font-romantic text-pink-600 text-center leading-tight drop-shadow-sm">
        Will you be my <br/> Valentine? 💘
      </h1>

      <div className="flex flex-col sm:flex-row items-center gap-8 relative h-16 w-full justify-center">
        <button 
          onClick={handleYesClick}
          className="bg-red-500 hover:bg-red-600 text-white px-12 py-5 rounded-full text-2xl font-bold shadow-xl hover:scale-110 transition-transform active:scale-95 z-10"
        >
          Yes ❤️
        </button>
        
        <button 
          onMouseEnter={handleNoHover}
          onClick={handleNoHover}
          style={noPos.position === 'fixed' ? { top: noPos.top, left: noPos.left, position: 'fixed' } : {}}
          className="bg-gray-200 text-gray-700 px-12 py-5 rounded-full text-2xl font-bold transition-all duration-75 ease-out z-40 shadow-md border border-gray-300"
        >
          No 💔
        </button>
      </div>

      <div className="pt-24 text-center max-w-lg opacity-50">
        <p className="font-romantic text-2xl text-pink-400">A question from the heart</p>
      </div>
    </div>
  );
};

export default ValentineHome;
