import React, { useState } from 'react';
import { Copy, Check, FileCode, Sparkles } from 'lucide-react';
import { PROFILE_INFO } from '../data/profileData';

export const TerminalBio: React.FC = () => {
  const [copied, setCopied] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<'profile' | 'sprint'>('profile');

  const profileCode = `/**
 * @developer Nguyễn Minh Quang (Quang.dev)
 * @institution University of Information Technology (UIT - VNUHCM)
 * @major Computer Science (2nd Year)
 */

export const developer = {
  name: "${PROFILE_INFO.name}",
  university: "${PROFILE_INFO.universityShort}",
  status: "Open to Software Engineer / Java Backend Internship",
  masteredStack: [
    "React 19", "Next.js (App Router)", "TypeScript", 
    "Tailwind CSS", "Zustand", "TanStack Query", "CI/CD Actions"
  ],
  activeSprint: [
    "Java Core (OOP, Multithreading, Streams)",
    "SQL Server (Schema & Query Optimization)",
    "Spring Boot (REST APIs & JWT Security)",
    "DSA (Daily LeetCode Problem Solving)"
  ],
  motto: "Clean code always looks like it was written by someone who cares."
};`;

  const sprintCode = `{
  "currentFocus": "Deepening Java Core & Spring Boot Microservices",
  "targetMilestone": "Internship 2025/2026 @ High-Scale Tech Companies",
  "recentAccomplishments": [
    "✅ Mastered modern React & Next.js App Router",
    "✅ Built automated CI/CD pipelines with GitHub Actions",
    "✅ Deep dive into OOP principles & SQL relational schemas"
  ],
  "contact": {
    "email": "${PROFILE_INFO.email}",
    "phone": "${PROFILE_INFO.phoneFormatted}",
    "github": "${PROFILE_INFO.github}",
    "linkedin": "${PROFILE_INFO.linkedin}"
  }
}`;

  const handleCopy = () => {
    const textToCopy = activeTab === 'profile' ? profileCode : sprintCode;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="glass-card overflow-hidden shadow-2xl border border-white/10 font-mono text-xs md:text-sm">
      {/* Window Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-dark-900/90 border-b border-white/5">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-rose-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-amber-500/80 inline-block" />
          <span className="w-3 h-3 rounded-full bg-emerald-500/80 inline-block" />
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-1 bg-dark-800/80 p-1 rounded-lg border border-white/5">
          <button
            onClick={() => setActiveTab('profile')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all text-xs ${
              activeTab === 'profile' 
                ? 'bg-accent-indigo/20 text-accent-cyan font-medium border border-accent-indigo/30' 
                : 'text-cream-300 hover:text-white'
            }`}
          >
            <FileCode className="w-3.5 h-3.5" />
            <span>developer.ts</span>
          </button>
          <button
            onClick={() => setActiveTab('sprint')}
            className={`flex items-center gap-1.5 px-3 py-1 rounded-md transition-all text-xs ${
              activeTab === 'sprint' 
                ? 'bg-accent-indigo/20 text-accent-cyan font-medium border border-accent-indigo/30' 
                : 'text-cream-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5 text-accent-amber" />
            <span>sprint.json</span>
          </button>
        </div>

        {/* Copy Action */}
        <button
          onClick={handleCopy}
          className="flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-dark-800 hover:bg-dark-700 text-cream-200 hover:text-white border border-white/5 transition-colors text-xs"
          title="Sao chép mã nguồn"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-emerald-400" />
              <span className="text-emerald-400">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" />
              <span>Copy</span>
            </>
          )}
        </button>
      </div>

      {/* Code Area */}
      <div className="p-5 md:p-6 bg-dark-950/90 overflow-x-auto text-cream-200 leading-relaxed max-h-[380px] overflow-y-auto">
        <pre className="font-mono">
          <code>
            {activeTab === 'profile' ? (
              <>
                <span className="text-emerald-400/70">{`/**\n * @developer Nguyễn Minh Quang (Quang.dev)\n * @institution University of Information Technology (UIT - VNUHCM)\n * @major Computer Science (2nd Year)\n */`}</span>
                {'\n\n'}
                <span className="text-accent-indigo font-bold">export const</span> <span className="text-accent-cyan">developer</span> = {'{\n'}
                {'  '}<span className="text-cream-300">name:</span> <span className="text-amber-300">"{PROFILE_INFO.name}"</span>,{'\n'}
                {'  '}<span className="text-cream-300">university:</span> <span className="text-amber-300">"{PROFILE_INFO.universityShort}"</span>,{'\n'}
                {'  '}<span className="text-cream-300">status:</span> <span className="text-emerald-400">"Open to Internship 2025/2026"</span>,{'\n'}
                {'  '}<span className="text-cream-300">masteredStack:</span> [{'\n'}
                {'    '}<span className="text-amber-300">"React 19"</span>, <span className="text-amber-300">"Next.js (App Router)"</span>, <span className="text-amber-300">"TypeScript"</span>,{'\n'}
                {'    '}<span className="text-amber-300">"Tailwind CSS"</span>, <span className="text-amber-300">"Zustand"</span>, <span className="text-amber-300">"TanStack Query"</span>, <span className="text-amber-300">"CI/CD Actions"</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="text-cream-300">activeSprint:</span> [{'\n'}
                {'    '}<span className="text-sky-300">"Java Core (OOP, Multithreading, Streams)"</span>,{'\n'}
                {'    '}<span className="text-sky-300">"SQL Server (Schema & Query Optimization)"</span>,{'\n'}
                {'    '}<span className="text-sky-300">"Spring Boot (REST APIs & JWT Security)"</span>,{'\n'}
                {'    '}<span className="text-sky-300">"DSA (Daily LeetCode Problem Solving)"</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="text-cream-300">motto:</span> <span className="text-purple-300">"Clean code always looks like it was written by someone who cares."</span>{'\n'}
                {'};'}
              </>
            ) : (
              <>
                {`{\n`}
                {'  '}<span className="text-accent-cyan">"currentFocus"</span>: <span className="text-amber-300">"Deepening Java Core & Spring Boot Microservices"</span>,{'\n'}
                {'  '}<span className="text-accent-cyan">"targetMilestone"</span>: <span className="text-amber-300">"Internship 2025/2026 @ High-Scale Tech Companies"</span>,{'\n'}
                {'  '}<span className="text-accent-cyan">"recentAccomplishments"</span>: [{'\n'}
                {'    '}<span className="text-emerald-400">"✅ Mastered modern React & Next.js App Router"</span>,{'\n'}
                {'    '}<span className="text-emerald-400">"✅ Built automated CI/CD pipelines with GitHub Actions"</span>,{'\n'}
                {'    '}<span className="text-emerald-400">"✅ Deep dive into OOP principles & SQL relational schemas"</span>{'\n'}
                {'  '}],{'\n'}
                {'  '}<span className="text-accent-cyan">"contact"</span>: {'{\n'}
                {'    '}<span className="text-cream-300">"email"</span>: <span className="text-amber-300">"${PROFILE_INFO.email}"</span>,{'\n'}
                {'    '}<span className="text-cream-300">"phone"</span>: <span className="text-amber-300">"${PROFILE_INFO.phoneFormatted}"</span>,{'\n'}
                {'    '}<span className="text-cream-300">"github"</span>: <span className="text-sky-300">"${PROFILE_INFO.github}"</span>{'\n'}
                {'  }'}{'\n'}
                {'}'}
              </>
            )}
          </code>
        </pre>
      </div>
    </div>
  );
};
