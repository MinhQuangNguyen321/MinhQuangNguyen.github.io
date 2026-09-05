import React, { useState, useEffect } from 'react';
import { Button21Oaks } from './Button21Oaks';
import { Menu, X, Terminal } from 'lucide-react';
import { PROFILE_INFO } from '../data/profileData';

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: "Giới thiệu", href: "#about" },
    { name: "Lộ trình & Tech Stack", href: "#roadmap" },
    { name: "Dự án", href: "#projects" },
    { name: "Thống kê", href: "#stats" },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 flex justify-center px-4 py-4 transition-all duration-500">
      <nav 
        className={`w-full max-w-6xl flex items-center justify-between px-5 py-2.5 rounded-full transition-all duration-500 ${
          scrolled 
            ? 'bg-dark-900/80 backdrop-blur-xl border border-white/10 shadow-[0_8px_32px_rgba(0,0,0,0.4)]' 
            : 'bg-dark-900/40 backdrop-blur-md border border-white/5'
        }`}
      >
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-full bg-gradient-to-tr from-accent-indigo to-accent-cyan flex items-center justify-center text-dark-950 font-bold text-sm shadow-md group-hover:scale-105 transition-transform">
            <Terminal className="w-5 h-5 text-dark-950" />
          </div>
          <div className="flex flex-col">
            <span className="font-display font-bold text-base text-cream-100 tracking-tight flex items-center gap-1.5">
              Quang<span className="text-accent-cyan">.dev</span>
            </span>
            <span className="text-[10px] text-cream-300 font-mono -mt-1">
              UIT • CS Sophomore
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-1 bg-dark-800/40 p-1 rounded-full border border-white/5">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="px-4 py-1.5 text-xs font-medium text-cream-200 hover:text-white rounded-full transition-colors hover:bg-white/5"
            >
              {link.name}
            </a>
          ))}
        </div>

        {/* Right Action: Status Pill + 21Oaks Button */}
        <div className="hidden lg:flex items-center gap-3">
          <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping inline-block" />
            <span>Open for Intern 2025/2026</span>
          </div>

          <Button21Oaks href="#contact" variant="cyan" className="scale-90">
            Liên hệ ngay
          </Button21Oaks>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-full bg-dark-800 text-cream-100 border border-white/10"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-x-4 top-20 bg-dark-900/95 backdrop-blur-2xl border border-white/10 rounded-3xl p-6 shadow-2xl flex flex-col gap-4 animate-fadeIn">
          <div className="flex flex-col gap-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-4 py-3 text-sm font-medium text-cream-100 hover:text-accent-cyan rounded-xl hover:bg-white/5 transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-col gap-3">
            <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-mono w-fit">
              <span className="w-2 h-2 rounded-full bg-emerald-400 inline-block" />
              <span>{PROFILE_INFO.status}</span>
            </div>
            <Button21Oaks 
              href="#contact" 
              variant="cyan"
              onClick={() => setMobileMenuOpen(false)}
              className="w-full justify-center"
            >
              Liên hệ hợp tác
            </Button21Oaks>
          </div>
        </div>
      )}
    </header>
  );
};
