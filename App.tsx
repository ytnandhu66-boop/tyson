
import React from 'react';
import ValentineHome from './components/ValentineHome';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-pink-100 px-4 py-3 flex items-center justify-center">
        <div className="flex items-center gap-2">
          <span className="text-2xl">💖</span>
          <h1 className="text-xl font-romantic text-pink-600 font-bold">Valentine Studio</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow container mx-auto p-4 max-w-4xl flex items-center justify-center">
        <ValentineHome />
      </main>

      {/* Footer is removed to focus solely on the core interaction */}
    </div>
  );
};

export default App;
