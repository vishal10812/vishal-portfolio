import React from 'react';
import { 
  GraduationCap, 
  Briefcase, 
  Cloud, 
  Code2, 
  Sparkles, 
  Compass, 
  CheckCircle2, 
  Server,
  Palette
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function About() {
  const { about, personal } = portfolioData;

  return (
    <section id="about" className="py-6 sm:py-8 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-xs font-mono tracking-wider uppercase text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            About Me
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            Engineering with <span className="gradient-text">Purpose & Precision</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            {about.tagline}
          </p>
        </div>

        {/* Bento Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          
          {/* Card 1: Main Story (2 columns wide on desktop) */}
          <div className="md:col-span-2 glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/5 rounded-full blur-3xl pointer-events-none group-hover:bg-blue-500/10 transition-colors" />
            
            <div>
              <div className="flex items-center gap-4 mb-5">
                <div className="w-14 h-14 rounded-2xl p-[2px] bg-gradient-to-tr from-blue-500 to-emerald-400 flex-shrink-0 shadow-md shadow-blue-500/20">
                  <img
                    src={personal.avatar}
                    alt={personal.name}
                    className="w-full h-full object-cover rounded-[14px]"
                  />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Vishal Kumar Pandey</h3>
                  <p className="text-xs text-blue-400 font-mono">Software Developer</p>
                </div>
              </div>
              <div className="space-y-4 text-slate-300 text-sm sm:text-base leading-relaxed">
                {about.paragraphs.map((p, idx) => (
                  <p key={idx}>{p}</p>
                ))}
              </div>
            </div>

            <div className="mt-6 pt-6 border-t border-white/5 flex flex-wrap items-center gap-4 text-xs font-mono text-slate-400">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <CheckCircle2 className="w-4 h-4" /> Production-tested
              </span>
              <span className="flex items-center gap-1.5 text-blue-400">
                <CheckCircle2 className="w-4 h-4" /> MVC Architecture
              </span>
              <span className="flex items-center gap-1.5 text-purple-400">
                <CheckCircle2 className="w-4 h-4" /> Role-Based Auth
              </span>
            </div>
          </div>

          {/* Card 2: Stats Counter */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400">
                <Briefcase className="w-5 h-5" />
              </div>
              <h3 className="text-lg font-bold text-white">Impact at a Glance</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {about.stats.map((stat, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-white/[0.02] border border-white/5">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-mono gradient-text">
                    {stat.value}
                  </div>
                  <div className="text-xs text-slate-400 mt-1">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 pt-4 border-t border-white/5 text-xs text-slate-400">
              📍 Based in <span className="text-slate-200">Noida, Uttar Pradesh</span>, open to remote and on-site opportunities.
            </div>
          </div>

          {/* Card 3: Backend & Enterprise Focus */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400">
                  <Server className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Enterprise Backend & Laravel</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Associate Software Engineer at <strong>UNI Business Solutions</strong>, building ATS, attendance and workforce platforms with REST APIs, MySQL and React.js.
              </p>
            </div>
            <div className="mt-5 text-xs text-red-400/90 font-mono bg-red-500/5 p-2.5 rounded-lg border border-red-500/10">
              Laravel • MySQL • REST APIs • Firebase
            </div>
          </div>

          {/* Card 4: Education Pathway */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400">
                  <GraduationCap className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Academic Rigor</h3>
              </div>
              <div className="space-y-2 text-xs sm:text-sm text-slate-300">
                <div>
                  <div className="font-semibold text-white">MCA (2022 - 2024)</div>
                  <div className="text-slate-400 text-xs">Arunachal University</div>
                </div>
              </div>
            </div>
            <div className="mt-5 text-xs text-indigo-400/90 font-mono bg-indigo-500/5 p-2.5 rounded-lg border border-indigo-500/10">
              Strong Foundations in Computer Applications
            </div>
          </div>

          {/* Card 5: Creative & UI Sensitivity */}
          <div className="glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400">
                  <Palette className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-white">Product Impact</h3>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                Built the AttenZ APIs used by 150+ employees, the Naukrimitr ATS that has parsed 20,000+ resumes, and a Call Review module used daily by 70 staff.
              </p>
            </div>
            <div className="mt-5 text-xs text-amber-400/90 font-mono bg-amber-500/5 p-2.5 rounded-lg border border-amber-500/10">
              AttenZ • Naukrimitr • Call Review
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
