import React, { useState } from 'react';
import { 
  Code2, 
  Layers, 
  Database, 
  Terminal, 
  CheckCircle2, 
  Sparkles,
  Server,
  FileCode,
  Globe,
  GitBranch,
  AppWindow,
  Cpu
} from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Skills() {
  const [activeTab, setActiveTab] = useState('all');

  const categories = [
    { id: 'all', label: 'All Skills' },
    { id: 'programmingLanguages', label: 'Programming Languages' },
    { id: 'frameworksLibraries', label: 'Frameworks & Libraries' },
    { id: 'database', label: 'Database' },
    { id: 'webTechnologies', label: 'Core Concepts' },
    { id: 'versionControlDeployment', label: 'Version Control & Deployment' },
    { id: 'developmentTools', label: 'Development Tools' },
  ];

  const getSkillsList = () => {
    if (activeTab === 'all') {
      return [
        ...portfolioData.skills.programmingLanguages,
        ...portfolioData.skills.frameworksLibraries,
        ...portfolioData.skills.database,
        ...portfolioData.skills.webTechnologies,
        ...portfolioData.skills.versionControlDeployment,
        ...portfolioData.skills.developmentTools,
      ];
    }
    return portfolioData.skills[activeTab] || [];
  };

  const getSkillIcon = (category) => {
    switch (category) {
      case 'Programming Languages':
        return <FileCode className="w-4 h-4 text-amber-400" />;
      case 'Frameworks & Libraries':
        return <Layers className="w-4 h-4 text-cyan-400" />;
      case 'Database':
        return <Database className="w-4 h-4 text-emerald-400" />;
      case 'Web Technologies':
        return <Globe className="w-4 h-4 text-blue-400" />;
      case 'Version Control & Deployment':
        return <GitBranch className="w-4 h-4 text-purple-400" />;
      case 'Development Tools':
        return <AppWindow className="w-4 h-4 text-rose-400" />;
      default:
        return <Code2 className="w-4 h-4 text-blue-400" />;
    }
  };

  const skillsToRender = getSkillsList();

  return (
    <section id="skills" className="py-8 sm:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-xs font-mono tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            Technical Skills
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            Verified Technical <span className="gradient-text-alt">Proficiencies</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Languages, frameworks, databases and tools used across my recent production projects.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveTab(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all duration-200 ${
                activeTab === cat.id
                  ? 'bg-gradient-to-r from-blue-600 to-emerald-600 text-white shadow-md shadow-blue-600/20 scale-105'
                  : 'bg-white/[0.03] text-slate-400 hover:text-white hover:bg-white/[0.08] border border-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3">
          {skillsToRender.map((skill, idx) => (
            <div
              key={idx}
              className="glass-card p-4 rounded-xl flex items-center justify-between gap-3 group transition-all duration-200 hover:-translate-y-1 hover:border-blue-500/30"
            >
              <div className="flex items-center gap-3">
                <div className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:scale-105 transition-transform">
                  {getSkillIcon(skill.category)}
                </div>
                <div>
                  <div className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">
                    {skill.name}
                  </div>
                  <div className="text-[11px] text-slate-500">
                    {skill.category}
                  </div>
                </div>
              </div>

              <span className="text-[10px] font-mono px-2 py-0.5 rounded-md border text-emerald-400 bg-emerald-500/10 border-emerald-500/20">
                Active
              </span>
            </div>
          ))}
        </div>

        {/* Categories Summary Card */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-3">
          <div className="glass-card p-4 rounded-xl border border-white/5">
            <div className="text-xs font-mono text-amber-400 mb-1">Programming Languages</div>
            <div className="text-sm font-semibold text-white">PHP • JavaScript • SQL</div>
          </div>
          <div className="glass-card p-4 rounded-xl border border-white/5">
            <div className="text-xs font-mono text-cyan-400 mb-1">Frameworks & Libraries</div>
            <div className="text-sm font-semibold text-white">Laravel • React.js • Node.js • Bootstrap • Eloquent ORM</div>
          </div>
          <div className="glass-card p-4 rounded-xl border border-white/5">
            <div className="text-xs font-mono text-emerald-400 mb-1">Database & Web Tech</div>
            <div className="text-sm font-semibold text-white">MySQL • Database Design • Query Writing • Migrations</div>
          </div>
        </div>

      </div>
    </section>
  );
}
