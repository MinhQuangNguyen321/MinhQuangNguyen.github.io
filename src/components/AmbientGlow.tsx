import React, { useState, useEffect } from 'react';
import { Sun, Sparkles, Moon } from 'lucide-react';

export const AmbientGlow: React.FC = () => {
  const [brightness, setBrightness] = useState<number>(75);
  const [isOpen, setIsOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.style.setProperty(
      '--ambient-brightness', 
      (brightness / 100).toString()
    );
  }, [brightness]);

  return (
    <div className="fixed bottom-6 right-6 z-40">
      <div className="flex items-center gap-2 bg-dark-900/90 backdrop-blur-md border border-white/10 p-2 rounded-full shadow-2xl transition-all duration-300">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-10 h-10 rounded-full flex items-center justify-center bg-dark-800 hover:bg-dark-700 text-cream-100 hover:text-accent-cyan transition-colors"
          title="Tùy chỉnh ánh sáng nền (Ambient Glow)"
        >
          {brightness > 60 ? (
            <Sun className="w-5 h-5 text-accent-cyan animate-pulse" />
          ) : brightness > 20 ? (
            <Sparkles className="w-5 h-5 text-accent-indigo" />
          ) : (
            <Moon className="w-5 h-5 text-cream-300" />
          )}
        </button>

        {isOpen && (
          <div className="flex items-center gap-3 pr-4 pl-2 animate-fadeIn">
            <span className="text-xs font-mono text-cream-300 whitespace-nowrap">
              Glow: {brightness}%
            </span>
            <input
              type="range"
              min="10"
              max="100"
              value={brightness}
              onChange={(e) => setBrightness(Number(e.target.value))}
              className="w-24 h-1.5 bg-dark-700 rounded-lg appearance-none cursor-pointer accent-accent-cyan"
            />
          </div>
        )}
      </div>
    </div>
  );
};
