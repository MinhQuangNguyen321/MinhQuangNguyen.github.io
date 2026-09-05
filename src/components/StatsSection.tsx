import React from 'react';
import { ScribbleCircle } from '../data/scribbles';
import { Activity, Flame, Award, BookOpen, GitCommit, Compass } from 'lucide-react';

export const StatsSection: React.FC = () => {
  return (
    <section id="stats" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 text-accent-cyan text-xs font-mono mb-4">
            <Activity className="w-3.5 h-3.5" />
            <span>GitHub Activity & Metrics</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-cream-50 leading-tight">
            Continuous{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-sky to-accent-indigo">
              Code & Discipline
              <ScribbleCircle color="#10B981" className="absolute -inset-2 pointer-events-none" />
            </span>
          </h2>
          <p className="text-cream-300 text-sm md:text-base mt-4 font-light">
            Sự kiên định và tiến bộ mỗi ngày được phản ánh qua commit history, streak liên tục và các bài toán thuật toán.
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          
          {/* Streak Card */}
          <div className="lg:col-span-6 glass-card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-cream-100 font-display font-bold text-lg">
                <Flame className="w-5 h-5 text-amber-400" />
                <span>GitHub Commit Streak</span>
              </div>
              <span className="text-xs font-mono text-cream-300">Live API</span>
            </div>
            
            <div className="flex justify-center items-center py-2 overflow-hidden rounded-xl bg-dark-950/60 border border-white/5">
              <img 
                src={`https://streak-stats.demolab.com/?user=MinhQuangNguyen321&theme=tokyonight&hide_border=true&background=090D15&ring=38BDF8&fire=818CF8&currStreakLabel=38BDF8`}
                alt="GitHub Streak Stats"
                className="w-full max-w-md object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Profile Summary Card */}
          <div className="lg:col-span-6 glass-card p-6 flex flex-col justify-between">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2 text-cream-100 font-display font-bold text-lg">
                <GitCommit className="w-5 h-5 text-accent-cyan" />
                <span>Hoạt Động & Ngôn Ngữ</span>
              </div>
              <span className="text-xs font-mono text-cream-300">Tokyo Night</span>
            </div>

            <div className="flex justify-center items-center py-2 overflow-hidden rounded-xl bg-dark-950/60 border border-white/5">
              <img 
                src={`https://github-profile-summary-cards.vercel.app/api/cards/repos-per-language?username=MinhQuangNguyen321&theme=tokyonight`}
                alt="Repos Per Language"
                className="w-full max-w-md object-contain"
                loading="lazy"
              />
            </div>
          </div>

          {/* Academic & University Profile */}
          <div className="lg:col-span-7 glass-card p-6 md:p-8 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 text-accent-cyan text-xs font-mono mb-2">
                <BookOpen className="w-4 h-4" />
                <span>Khoa học Máy tính • UIT (VNU-HCM)</span>
              </div>
              <h3 className="font-display font-bold text-xl md:text-2xl text-cream-50 mb-3">
                Rèn luyện tư duy Khoa học Máy tính bài bản
              </h3>
              <p className="text-xs md:text-sm text-cream-200 leading-relaxed font-light mb-6">
                Chương trình đào tạo tại UIT cung cấp nền móng vững chắc về Cấu trúc dữ liệu & Giải thuật (DSA), Kiến trúc máy tính, Hệ điều hành, Mạng máy tính và Cơ sở dữ liệu quan hệ. Định hướng của mình không chỉ dừng lại ở việc dùng thư viện, mà là hiểu sâu cách thức hệ thống vận hành bên dưới tầng trừu tượng.
              </p>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-4 border-t border-white/5 font-mono text-xs">
              <div className="p-3 rounded-xl bg-dark-800/80 border border-white/5">
                <span className="text-cream-300 block text-[11px]">Năm học</span>
                <span className="text-white font-bold">Năm 2 (2024-2028)</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-800/80 border border-white/5">
                <span className="text-cream-300 block text-[11px]">Ngành</span>
                <span className="text-accent-cyan font-bold">Computer Science</span>
              </div>
              <div className="p-3 rounded-xl bg-dark-800/80 border border-white/5 col-span-2 sm:col-span-1">
                <span className="text-cream-300 block text-[11px]">Khuôn viên</span>
                <span className="text-accent-sky font-bold">ĐHQG TP.HCM</span>
              </div>
            </div>
          </div>

          {/* Engineering Philosophy Card */}
          <div className="lg:col-span-5 glass-card p-6 md:p-8 flex flex-col justify-between bg-gradient-to-br from-dark-850 to-dark-900 border-accent-indigo/20">
            <div>
              <div className="flex items-center gap-2 text-accent-indigo text-xs font-mono mb-2">
                <Compass className="w-4 h-4 text-accent-indigo" />
                <span>Triết lý Lập trình</span>
              </div>
              <h3 className="font-display font-bold text-xl text-cream-50 mb-4">
                "Learn → Build → Share → Improve"
              </h3>
              <p className="text-xs text-cream-200 leading-relaxed font-light italic mb-4">
                "Code is not just about making things work. It's about building something maintainable, scalable, and meaningful."
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-white/5 text-xs text-cream-300 font-mono">
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-accent-cyan" />
                <span>Ưu tiên Clean Code & SOLID principles</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-accent-indigo" />
                <span>Chủ động thử thách bản thân với DSA & System Design</span>
              </div>
              <div className="flex items-center gap-2">
                <Award className="w-3.5 h-3.5 text-emerald-400" />
                <span>Mục tiêu: Đóng góp giá trị thực tế cho doanh nghiệp</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
