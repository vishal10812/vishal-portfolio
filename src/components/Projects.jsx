import React from 'react';
import { Users, CalendarCheck, Layers, CheckCircle2 } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

const icons = { 'naukrimitr': Users, 'attenz': CalendarCheck, 'student-admin': Layers };

export default function Projects() {
  return (
    <section id="projects" className="py-8 sm:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-xs font-mono tracking-wider uppercase text-blue-400 bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-full">
            Selected Work
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            Projects I've <span className="gradient-text">Built</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Recruitment, attendance and admin systems built with PHP, Laravel, React.js and MySQL.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {portfolioData.projects.map((project) => {
            const Icon = icons[project.id] || Layers;
            return (
              <div key={project.id} className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between group transition-all duration-300 hover:-translate-y-1.5 hover:border-blue-500/30">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-blue-500/10 border border-blue-500/20 text-blue-400 font-medium">
                      {project.badge}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{project.meta}</span>
                  </div>
                  <div className="flex items-start gap-3 mb-2">
                    <div className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10">
                      <Icon className="w-5 h-5 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white group-hover:text-blue-400 transition-colors">{project.title}</h3>
                      <p className="text-xs text-slate-400 font-medium">{project.subtitle}</p>
                    </div>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-3">{project.description}</p>
                  <ul className="space-y-1.5 mb-3">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 mt-0.5 flex-shrink-0" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-2 border-t border-white/5">
                  {project.tags.map((tag) => (
                    <span key={tag} className="text-[10px] font-mono px-2 py-0.5 rounded bg-white/[0.03] text-slate-300 border border-white/5">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
