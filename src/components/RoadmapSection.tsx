import React, { useState } from 'react';
import { SKILLS_DATA, ROADMAP_STAGES, SkillItem } from '../data/profileData';
import { ScribbleDoubleUnderline } from '../data/scribbles';
import { CheckCircle2, Clock, Sparkles, Filter, Layers } from 'lucide-react';

export const RoadmapSection: React.FC = () => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'mastered' | 'in-progress' | 'roadmap'>('all');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  const filteredSkills = SKILLS_DATA.filter((skill: SkillItem) => {
    const matchesStatus = activeFilter === 'all' || skill.status === activeFilter;
    const matchesCategory = activeCategory === 'all' || skill.category === activeCategory;
    return matchesStatus && matchesCategory;
  });

  const categories = [
    { id: 'all', label: 'Tất cả lĩnh vực' },
    { id: 'frontend', label: '🌐 Frontend & UI' },
    { id: 'backend', label: '⚙️ Enterprise Backend' },
    { id: 'devops', label: '☁️ DevOps & Tools' },
    { id: 'cs-fundamentals', label: '🧠 CS Fundamentals' },
  ];

  return (
    <section id="roadmap" className="py-24 relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header with 21Oaks Scribble */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-indigo/10 border border-accent-indigo/20 text-accent-cyan text-xs font-mono mb-4">
            <Layers className="w-3.5 h-3.5" />
            <span>Kỹ năng & Bản đồ Tiến độ</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-cream-50 leading-tight">
            Engineering{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan to-accent-indigo">
              Roadmap & Arsenal
              <ScribbleDoubleUnderline color="#6366F1" className="w-full h-3 -bottom-2 left-0 absolute" />
            </span>
          </h2>
          <p className="text-cream-300 text-sm md:text-base mt-4 font-light">
            Theo dõi minh bạch lộ trình học tập và rèn luyện kỹ thuật từ Frontend hiện đại đến Backend Java doanh nghiệp và Khoa học Máy tính.
          </p>
        </div>

        {/* Milestone Progression Summary Bars */}
        <div className="glass-card p-6 md:p-8 mb-12 border border-white/10">
          <h3 className="font-display font-bold text-lg md:text-xl text-cream-100 mb-6 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-accent-cyan" />
            Tiến độ Theo Từng Giai Đoạn (Milestone Progress)
          </h3>

          <div className="space-y-6">
            {ROADMAP_STAGES.map((stage) => (
              <div key={stage.phase} className="space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs md:text-sm gap-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-accent-cyan text-xs font-semibold px-2 py-0.5 rounded bg-dark-800 border border-white/5">
                      {stage.phase}
                    </span>
                    <span className="font-medium text-cream-100">{stage.title}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-xs text-cream-300 font-mono">
                      {stage.status}
                    </span>
                    <span className="font-mono font-bold text-accent-sky">
                      {stage.progress}%
                    </span>
                  </div>
                </div>

                {/* Progress bar line */}
                <div className="h-2 w-full bg-dark-800 rounded-full overflow-hidden p-0.5 border border-white/5">
                  <div 
                    className={`h-full rounded-full transition-all duration-1000 ${
                      stage.progress === 100 
                        ? 'bg-gradient-to-r from-emerald-500 to-accent-cyan' 
                        : stage.progress >= 70 
                        ? 'bg-gradient-to-r from-accent-indigo to-accent-sky' 
                        : 'bg-gradient-to-r from-amber-500 to-rose-400'
                    }`}
                    style={{ width: `${stage.progress}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Interactive Filter Controls */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-4 mb-8 pb-4 border-b border-white/5">
          
          {/* Status Tabs */}
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => setActiveFilter('all')}
              className={`px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeFilter === 'all'
                  ? 'bg-cream-100 text-dark-950 font-bold shadow-md'
                  : 'bg-dark-800/80 text-cream-300 hover:text-white border border-white/5'
              }`}
            >
              Tất cả ({SKILLS_DATA.length})
            </button>
            <button
              onClick={() => setActiveFilter('mastered')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeFilter === 'mastered'
                  ? 'bg-emerald-500 text-dark-950 font-bold shadow-md'
                  : 'bg-dark-800/80 text-emerald-400 hover:text-emerald-300 border border-emerald-500/20'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              Đã làm chủ (✅)
            </button>
            <button
              onClick={() => setActiveFilter('in-progress')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeFilter === 'in-progress'
                  ? 'bg-accent-indigo text-white font-bold shadow-md'
                  : 'bg-dark-800/80 text-accent-sky hover:text-white border border-accent-indigo/30'
              }`}
            >
              <Clock className="w-3.5 h-3.5" />
              Đang tăng tốc (⏳ Sprint)
            </button>
            <button
              onClick={() => setActiveFilter('roadmap')}
              className={`flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium transition-all ${
                activeFilter === 'roadmap'
                  ? 'bg-amber-500 text-dark-950 font-bold shadow-md'
                  : 'bg-dark-800/80 text-amber-400 hover:text-amber-300 border border-amber-500/20'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              Kế hoạch quý tới (Roadmap)
            </button>
          </div>

          {/* Domain Category Selector */}
          <div className="flex items-center gap-1 overflow-x-auto max-w-full pb-1">
            <Filter className="w-4 h-4 text-cream-300 mr-1 hidden sm:inline-block" />
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono transition-all whitespace-nowrap ${
                  activeCategory === cat.id
                    ? 'bg-white/15 text-white font-semibold'
                    : 'text-cream-300 hover:text-cream-100'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

        </div>

        {/* Skills Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill: SkillItem) => {
            const isMastered = skill.status === 'mastered';
            const isInProgress = skill.status === 'in-progress';

            return (
              <div 
                key={skill.id}
                className="glass-card p-5 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top Row: Name & Status Pill */}
                <div>
                  <div className="flex items-start justify-between gap-3 mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-xl bg-dark-800/90 border border-white/10 flex items-center justify-center p-2 group-hover:scale-105 transition-transform">
                        <img 
                          src={`https://skillicons.dev/icons?i=${skill.icon}`} 
                          alt={skill.name}
                          className="w-full h-full object-contain"
                          onError={(e) => {
                            // Fallback if icon missing
                            (e.target as HTMLElement).style.display = 'none';
                          }}
                        />
                      </div>
                      <div>
                        <h4 className="font-display font-bold text-base text-cream-50 group-hover:text-accent-cyan transition-colors">
                          {skill.name}
                        </h4>
                        <span className="text-[11px] font-mono text-cream-300 capitalize">
                          {skill.category.replace('-', ' ')}
                        </span>
                      </div>
                    </div>

                    {/* Status Badge */}
                    {isMastered ? (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-[11px] font-mono font-medium whitespace-nowrap">
                        <CheckCircle2 className="w-3 h-3" />
                        Đã làm chủ
                      </span>
                    ) : isInProgress ? (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-accent-indigo/20 border border-accent-indigo/40 text-accent-sky text-[11px] font-mono font-medium whitespace-nowrap animate-pulse">
                        <Clock className="w-3 h-3" />
                        Active Sprint
                      </span>
                    ) : (
                      <span className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-[11px] font-mono font-medium whitespace-nowrap">
                        <Sparkles className="w-3 h-3" />
                        Roadmap
                      </span>
                    )}
                  </div>

                  {/* Skill Description */}
                  <p className="text-xs text-cream-200 leading-relaxed font-light mb-4">
                    {skill.description}
                  </p>
                </div>

                {/* Bottom Row: Tags & Progress Bar */}
                <div className="pt-3 border-t border-white/5 space-y-3">
                  <div className="flex flex-wrap gap-1.5">
                    {skill.tags.map((tag) => (
                      <span 
                        key={tag}
                        className="px-2 py-0.5 rounded-md bg-dark-800 text-[10px] font-mono text-cream-300 border border-white/5"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Progress Indicator */}
                  <div className="space-y-1">
                    <div className="flex justify-between text-[11px] font-mono">
                      <span className="text-cream-300">Độ thuần thục</span>
                      <span className="text-accent-cyan font-bold">{skill.progress}%</span>
                    </div>
                    <div className="w-full h-1.5 bg-dark-800 rounded-full overflow-hidden">
                      <div 
                        className={`h-full rounded-full ${
                          isMastered 
                            ? 'bg-emerald-400' 
                            : isInProgress 
                            ? 'bg-accent-indigo' 
                            : 'bg-amber-400'
                        }`}
                        style={{ width: `${skill.progress}%` }}
                      />
                    </div>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
