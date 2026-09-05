import React, { useState } from 'react';
import { PROJECTS_DATA, ProjectItem } from '../data/profileData';
import { Button21Oaks } from './Button21Oaks';
import { ScribbleUnderline } from '../data/scribbles';
import { ExternalLink, Code2, Check, X, FolderGit2 } from 'lucide-react';
import { GitHubIcon } from './BrandIcons';

export const ProjectsSection: React.FC = () => {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  return (
    <section id="projects" className="py-24 relative border-t border-white/5 bg-dark-900/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-accent-cyan/10 border border-accent-cyan/20 text-accent-cyan text-xs font-mono mb-4">
            <FolderGit2 className="w-3.5 h-3.5" />
            <span>Thực hành & Dự án cá nhân</span>
          </div>

          <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-cream-50 leading-tight">
            Featured{' '}
            <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-accent-cyan via-accent-sky to-accent-indigo">
              Engineering Work
              <ScribbleUnderline color="#00F2FE" className="w-full h-3 -bottom-2 left-0 absolute" />
            </span>
          </h2>
          <p className="text-cream-300 text-sm md:text-base mt-4 font-light">
            Các dự án học tập và thực nghiệm kiến trúc phần mềm, từ nghiên cứu Next.js sâu đến hệ sinh thái Full-stack với Spring Boot.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {PROJECTS_DATA.map((project: ProjectItem) => (
            <div 
              key={project.id}
              className={`glass-card p-6 md:p-7 flex flex-col justify-between group transition-all duration-300 relative overflow-hidden ${
                project.isFeatured ? 'lg:col-span-2 border-accent-indigo/30 shadow-[0_0_30px_rgba(99,102,241,0.1)]' : ''
              }`}
            >
              {/* Top Meta */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="px-3 py-1 rounded-full bg-dark-800 text-accent-cyan text-xs font-mono border border-white/5">
                    {project.category}
                  </span>
                  <span className="px-2.5 py-1 rounded-full bg-accent-indigo/10 text-accent-sky text-xs font-mono border border-accent-indigo/20">
                    {project.badge}
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl md:text-2xl text-cream-50 group-hover:text-accent-cyan transition-colors mb-2">
                  {project.title}
                </h3>
                <p className="text-xs font-mono text-cream-300 mb-4">
                  {project.subtitle}
                </p>

                <p className="text-xs md:text-sm text-cream-200 leading-relaxed font-light mb-6">
                  {project.description}
                </p>

                {/* Highlights List */}
                <div className="space-y-2 mb-6">
                  <div className="text-xs font-mono font-semibold text-cream-100 flex items-center gap-1.5 mb-2">
                    <Code2 className="w-3.5 h-3.5 text-accent-cyan" />
                    Điểm nhấn kỹ thuật:
                  </div>
                  {project.highlights.map((item, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-cream-200 font-light">
                      <Check className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Bottom: Tech Badges & Actions */}
              <div className="pt-5 border-t border-white/5 space-y-5">
                {/* Tech Pills */}
                <div className="flex flex-wrap gap-1.5">
                  {project.techStack.map((tech) => (
                    <span 
                      key={tech}
                      className="px-2.5 py-1 rounded-lg bg-dark-800 text-xs font-mono text-cream-200 border border-white/5"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Buttons */}
                <div className="flex flex-wrap items-center gap-3">
                  <Button21Oaks 
                    href={project.githubUrl} 
                    target="_blank"
                    variant="cyan"
                    icon={<GitHubIcon className="w-4 h-4" />}
                  >
                    Xem Repository
                  </Button21Oaks>

                  <button
                    onClick={() => setSelectedProject(project)}
                    className="px-4 py-2.5 rounded-full text-xs font-mono text-cream-200 hover:text-white bg-dark-800/80 hover:bg-dark-700 border border-white/10 transition-colors flex items-center gap-1.5"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    Chi tiết
                  </button>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>

      {/* Project Detail Modal */}
      {selectedProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-dark-950/80 backdrop-blur-md animate-fadeIn">
          <div className="glass-card max-w-2xl w-full p-6 md:p-8 bg-dark-900 border border-white/15 rounded-3xl shadow-2xl relative max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setSelectedProject(null)}
              className="absolute top-6 right-6 p-2 rounded-full bg-dark-800 hover:bg-dark-700 text-cream-200 hover:text-white border border-white/10"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="px-3 py-1 rounded-full bg-accent-indigo/20 text-accent-cyan text-xs font-mono border border-accent-indigo/30">
              {selectedProject.category}
            </span>

            <h3 className="font-display font-bold text-2xl text-cream-50 mt-3 mb-1">
              {selectedProject.title}
            </h3>
            <p className="text-xs font-mono text-cream-300 mb-6">
              {selectedProject.subtitle}
            </p>

            <p className="text-sm text-cream-200 leading-relaxed font-light mb-6">
              {selectedProject.description}
            </p>

            <div className="space-y-4 mb-6">
              <h4 className="text-xs font-mono font-bold text-accent-cyan uppercase tracking-wider">
                Kiến trúc & Điểm nhấn triển khai:
              </h4>
              <div className="space-y-2.5">
                {selectedProject.highlights.map((h, i) => (
                  <div key={i} className="flex items-start gap-2.5 text-xs text-cream-100">
                    <Check className="w-4 h-4 text-emerald-400 mt-0.5 flex-shrink-0" />
                    <span>{h}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-3 mb-8">
              <h4 className="text-xs font-mono font-bold text-accent-cyan uppercase tracking-wider">
                Công nghệ sử dụng:
              </h4>
              <div className="flex flex-wrap gap-2">
                {selectedProject.techStack.map((tech) => (
                  <span 
                    key={tech}
                    className="px-3 py-1 rounded-lg bg-dark-800 text-xs font-mono text-cream-100 border border-white/10"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3 pt-4 border-t border-white/10">
              <Button21Oaks 
                href={selectedProject.githubUrl} 
                target="_blank"
                variant="cyan"
              >
                Mở GitHub Repo
              </Button21Oaks>
              <button
                onClick={() => setSelectedProject(null)}
                className="px-5 py-2.5 rounded-full text-xs font-mono text-cream-300 hover:text-white bg-dark-800 border border-white/10"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
