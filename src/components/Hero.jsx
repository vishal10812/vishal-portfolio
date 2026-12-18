import React, { useState, useEffect } from 'react';
import { 
  ArrowRight, 
  Mail, 
  Phone, 
  Download, 
  Terminal, 
  CheckCircle, 
  Layers, 
  Database, 
  Globe 
} from 'lucide-react';
import { Github, Linkedin, WhatsApp } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % portfolioData.personal.subRoles.length);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const techBadges = [
    { name: "PHP", color: "text-indigo-400 bg-indigo-400/10 border-indigo-400/20" },
    { name: "JavaScript", color: "text-amber-400 bg-amber-400/10 border-amber-400/20" },
    { name: "Laravel", color: "text-red-400 bg-red-400/10 border-red-400/20" },
    { name: "React.js", color: "text-cyan-400 bg-cyan-400/10 border-cyan-400/20" },
    { name: "Node.js", color: "text-emerald-400 bg-emerald-400/10 border-emerald-400/20" },
    { name: "MySQL", color: "text-teal-400 bg-teal-400/10 border-teal-400/20" },
    { name: "REST APIs", color: "text-blue-400 bg-blue-400/10 border-blue-400/20" },
    { name: "Firebase", color: "text-orange-400 bg-orange-400/10 border-orange-400/20" },
    { name: "Oops", color: "text-violet-400 bg-violet-400/10 border-violet-400/20" },
  ];

  return (
    <section id="home" className="relative pt-20 pb-4 sm:pt-24 sm:pb-6 flex items-center justify-center overflow-hidden">
      {/* Background Ambient Glow Circles */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[550px] h-[550px] bg-gradient-to-tr from-blue-600/20 via-indigo-600/15 to-emerald-500/15 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-10 left-10 w-72 h-72 bg-emerald-500/10 rounded-full blur-[90px] pointer-events-none -z-10" />
      <div className="absolute top-32 right-10 w-80 h-80 bg-blue-500/10 rounded-full blur-[100px] pointer-events-none -z-10" />

      {/* Grid Pattern overlay */}
      <div 
        className="absolute inset-0 bg-[linear-gradient(to_right,#1f293d08_1px,transparent_1px),linear-gradient(to_bottom,#1f293d08_1px,transparent_1px)] bg-[size:3.5rem_3.5rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none -z-10" 
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        {/* Profile Avatar Showcase */}
        <div className="relative inline-block mb-5 group">
          <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full p-[3px] bg-gradient-to-tr from-blue-500 via-indigo-500 to-emerald-400 shadow-2xl shadow-blue-500/25 group-hover:shadow-blue-500/40 transition-all duration-300 group-hover:scale-105">
            <img
              src={portfolioData.personal.avatar}
              alt={portfolioData.personal.name}
              className="w-full h-full object-cover rounded-full bg-[#0a0f1d]"
            />
          </div>
          <div className="absolute bottom-1 right-1 p-1.5 bg-[#080c14] rounded-full border border-emerald-500/50 shadow-md">
            <span className="relative flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
          </div>
        </div>

        {/* Availability Badge */}
        <div className="block mb-4">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-400 text-xs sm:text-sm font-medium backdrop-blur-md shadow-sm shadow-emerald-500/10">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>{portfolioData.personal.status}</span>
          </div>
        </div>

        {/* Main Name & Title */}
        <h3 className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-3">
          Hi, I'm <span className="gradient-text">{portfolioData.personal.name}</span>
        </h3>

        {/* Sub-Roles Cycle */}
        <div className="h-10 sm:h-12 flex items-center justify-center text-xl sm:text-2xl md:text-3xl font-semibold text-slate-300 mb-3">
          <span className="text-slate-400 font-mono mr-2">&lt;</span>
          <span className="text-blue-400 transition-all duration-300">
            {portfolioData.personal.subRoles[roleIndex]}
          </span>
          <span className="text-slate-400 font-mono ml-2">/&gt;</span>
        </div>

        {/* Concise Hero Statement */}
        <p className="max-w-2xl mx-auto text-base sm:text-lg text-slate-400 leading-relaxed mb-6">
          Software engineer crafting production-grade web applications. Blending 
          <span className="text-slate-200 font-medium"> dynamic React interfaces </span> 
          with robust <span className="text-slate-200 font-medium">PHP/Laravel & Node.js </span> 
          backends and MySQL databases.
        </p>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-6">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-gradient-to-r from-blue-600 via-indigo-600 to-emerald-600 hover:from-blue-500 hover:to-emerald-500 text-white shadow-lg shadow-blue-600/25 hover:shadow-blue-600/35 transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-white/20 transition-all duration-200 backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>Get in Touch</span>
          </a>

          <a
            href={portfolioData.personal.resumeUrl}
            download="Vishal_Kumar_Pandey_Resume.pdf"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm bg-white/5 hover:bg-white/10 text-slate-200 border border-white/10 hover:border-white/20 transition-all duration-200 backdrop-blur-md hover:-translate-y-0.5 active:translate-y-0"
          >
            <Download className="w-4 h-4 text-blue-400" />
            <span>Download CV</span>
          </a>
        </div>

        {/* Social Quick Links */}
        <div className="flex items-center justify-center gap-3 text-slate-400 mb-6">
          <a
            href={portfolioData.personal.socials.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Vishal Kumar Pandey LinkedIn"
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:text-blue-400 hover:border-blue-400/40 hover:bg-blue-400/10 transition-all"
          >
            <Linkedin className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personal.socials.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Chat on WhatsApp"
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 text-emerald-400 hover:text-emerald-300 hover:border-emerald-400/40 hover:bg-emerald-400/10 transition-all"
          >
            <WhatsApp className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personal.socials.email}
            aria-label="Email Vishal Kumar Pandey"
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:text-emerald-400 hover:border-emerald-400/40 hover:bg-emerald-400/10 transition-all"
          >
            <Mail className="w-5 h-5" />
          </a>
          <a
            href={portfolioData.personal.socials.phone}
            aria-label="Call Vishal Kumar Pandey"
            className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 hover:text-indigo-400 hover:border-indigo-400/40 hover:bg-indigo-400/10 transition-all"
          >
            <Phone className="w-5 h-5" />
          </a>
        </div>

        {/* Tech Stack Ribbon */}
        <div className="pt-4 border-t border-white/10">
          <p className="text-xs uppercase font-mono tracking-wider text-slate-500 mb-3">
            Core Technical Ecosystem
          </p>
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            {techBadges.map((badge) => (
              <span
                key={badge.name}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium border backdrop-blur-sm transition-transform hover:scale-105 ${badge.color}`}
              >
                {badge.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
