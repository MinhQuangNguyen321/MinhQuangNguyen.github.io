import React from 'react';
import { PROFILE_INFO } from '../data/profileData';
import { ArrowUp, Terminal, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 border-t border-white/5 relative bg-dark-950 text-cream-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-white/5">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-accent-indigo to-accent-cyan flex items-center justify-center text-dark-950 font-bold">
              <Terminal className="w-4 h-4 text-dark-950" />
            </div>
            <div>
              <span className="font-display font-bold text-cream-100 text-sm">
                {PROFILE_INFO.name}
              </span>
              <p className="text-[11px] font-mono text-cream-300">
                {PROFILE_INFO.major} • {PROFILE_INFO.universityShort}
              </p>
            </div>
          </div>

          {/* Quick Nav */}
          <div className="flex flex-wrap justify-center gap-6 text-xs font-mono">
            <a href="#about" className="hover:text-white transition-colors">Giới thiệu</a>
            <a href="#roadmap" className="hover:text-white transition-colors">Lộ trình</a>
            <a href="#projects" className="hover:text-white transition-colors">Dự án</a>
            <a href="#stats" className="hover:text-white transition-colors">Thống kê</a>
            <a href="#contact" className="hover:text-white transition-colors">Liên hệ</a>
          </div>

          {/* Back to top */}
          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-dark-800 hover:bg-dark-700 text-cream-200 hover:text-white border border-white/10 text-xs font-mono transition-all"
          >
            <span>Về đầu trang</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Bottom Credits */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs font-mono text-cream-300/70 gap-3">
          <p>© {new Date().getFullYear()} {PROFILE_INFO.englishName}. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            Designed with <Heart className="w-3 h-3 text-rose-500 fill-rose-500" /> & inspired by <a href="https://21oaks.org/" target="_blank" rel="noopener noreferrer" className="text-cream-200 hover:text-accent-cyan underline">21oaks.org</a>
          </p>
        </div>
      </div>
    </footer>
  );
};
