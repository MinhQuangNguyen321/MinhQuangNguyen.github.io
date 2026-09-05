import React from 'react';
import { Button21Oaks } from './Button21Oaks';
import { TerminalBio } from './TerminalBio';
import { ScribbleUnderline, ScribbleSparkle } from '../data/scribbles';
import { PROFILE_INFO, STATS_SUMMARY } from '../data/profileData';
import { GraduationCap, Mail } from 'lucide-react';
import { GitHubIcon, LinkedInIcon } from './BrandIcons';

export const Hero: React.FC = () => {
  return (
    <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Tagline / Pill */}
        <div className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-dark-800/80 border border-white/10 w-fit backdrop-blur-md mb-8 animate-fadeIn">
          <GraduationCap className="w-4 h-4 text-accent-cyan" />
          <span className="text-xs font-mono text-cream-200">
            {PROFILE_INFO.major} • <strong className="text-white">{PROFILE_INFO.universityShort}</strong>
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-accent-cyan animate-pulse" />
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left: Editorial Headline & Actions */}
          <div className="lg:col-span-7 flex flex-col items-start text-left">
            <h1 className="font-display font-extrabold text-4xl sm:text-5xl md:text-6xl text-cream-50 leading-[1.15] tracking-tight mb-6">
              Engineering{' '}
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-sky to-accent-indigo">
                Resilient Systems
                <ScribbleUnderline color="#00F2FE" className="w-full h-3.5 -bottom-2 left-0 absolute" />
              </span>
              <br />
              with Modern Frontend Finesse.
            </h1>

            <p className="text-cream-200 text-base md:text-lg leading-relaxed mb-8 max-w-2xl font-light">
              Chào bạn, mình là <strong className="text-white font-semibold">{PROFILE_INFO.name}</strong> — sinh viên năm 2 ngành Khoa học Máy tính tại <strong className="text-white font-semibold">UIT</strong>. 
              Mình kết hợp nền tảng Frontend hiện đại (<span className="text-accent-cyan">Next.js App Router, React, TypeScript</span>) cùng kỷ luật kiến trúc Backend doanh nghiệp (<span className="text-accent-indigo">Java Core, Spring Boot, SQL Server</span>) để tạo ra các hệ thống phần mềm hiệu năng cao và có thể mở rộng.
            </p>

            {/* Signature 21Oaks Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 mb-10">
              <Button21Oaks href="#roadmap" variant="cyan">
                Xem Lộ trình Kỹ năng
              </Button21Oaks>

              <Button21Oaks href="#projects" variant="indigo">
                Khám phá Dự án
              </Button21Oaks>

              <a
                href={PROFILE_INFO.github}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-dark-800 hover:bg-dark-700 border border-white/10 text-cream-200 hover:text-white transition-all hover:scale-105"
                title="GitHub Profile"
              >
                <GitHubIcon className="w-5 h-5" />
              </a>

              <a
                href={PROFILE_INFO.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-11 h-11 rounded-full flex items-center justify-center bg-dark-800 hover:bg-dark-700 border border-white/10 text-cream-200 hover:text-accent-sky transition-all hover:scale-105"
                title="LinkedIn Profile"
              >
                <LinkedInIcon className="w-5 h-5" />
              </a>

              <a
                href={`mailto:${PROFILE_INFO.email}`}
                className="w-11 h-11 rounded-full flex items-center justify-center bg-dark-800 hover:bg-dark-700 border border-white/10 text-cream-200 hover:text-rose-400 transition-all hover:scale-105"
                title="Send Email"
              >
                <Mail className="w-5 h-5" />
              </a>
            </div>

            {/* Sparkle decorative */}
            <div className="flex items-center gap-2 text-xs font-mono text-cream-300">
              <ScribbleSparkle className="w-4 h-4 text-accent-cyan" />
              <span>Target: Full-Stack / Java Backend Internship 2025 - 2026</span>
            </div>
          </div>

          {/* Right: Interactive Terminal Code Card */}
          <div className="lg:col-span-5 w-full">
            <div className="relative">
              {/* Subtle background glow behind terminal */}
              <div className="absolute -inset-4 bg-gradient-to-tr from-accent-indigo/20 via-accent-cyan/15 to-transparent rounded-3xl blur-2xl -z-10 pointer-events-none" />
              <TerminalBio />
            </div>
          </div>

        </div>

        {/* Stats Summary Counter Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS_SUMMARY.map((stat) => (
            <div 
              key={stat.label} 
              className="glass-card p-5 flex flex-col justify-center items-center text-center group"
            >
              <div className="font-display font-extrabold text-3xl md:text-4xl text-cream-50 flex items-baseline gap-1.5 mb-1 group-hover:scale-105 transition-transform">
                <span className={`text-transparent bg-clip-text bg-gradient-to-r ${stat.color}`}>
                  {stat.value}
                </span>
                <span className="text-xs font-mono font-normal text-cream-300">
                  {stat.suffix}
                </span>
              </div>
              <div className="text-xs font-medium text-cream-300">
                {stat.label}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
