import React from 'react';
import { Award, GraduationCap, ExternalLink, Calendar, MapPin, CheckCircle } from 'lucide-react';
import { portfolioData } from '../data/portfolioData';

export default function Certifications() {
  const { certifications, education } = portfolioData;

  return (
    <section id="education" className="py-8 sm:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-xs font-mono tracking-wider uppercase text-amber-400 bg-amber-500/10 border border-amber-500/20 px-3 py-1 rounded-full">
            Academic Background
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 tracking-tight">
            Education & <span className="gradient-text">Qualifications</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Degree details and academic background.
          </p>
        </div>

        {/* Certifications Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-5">
          {certifications.map((cert, idx) => (
            <div
              key={idx}
              className="glass-card rounded-2xl p-4 sm:p-5 flex flex-col justify-between group transition-all duration-200 hover:-translate-y-1 hover:border-amber-500/30"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-2">
                  <div className="flex items-center gap-3">
                    <div className="p-2.5 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-400 group-hover:scale-105 transition-transform">
                      <Award className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-xs font-mono text-amber-400 font-medium">
                        Verified Credential
                      </span>
                      <h3 className="text-lg font-bold text-white group-hover:text-amber-300 transition-colors">
                        {cert.title}
                      </h3>
                    </div>
                  </div>
                </div>

                <div className="text-xs font-medium text-slate-300 mb-2">
                  Issuer: <span className="text-white font-semibold">{cert.issuer}</span>
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed mb-3">
                  {cert.description}
                </p>
              </div>

              <div className="pt-3 border-t border-white/5 flex items-center justify-between">
                <span className="text-xs font-mono text-slate-500 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5" /> {cert.date}
                </span>

                <a
                  href={cert.credentialUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-amber-400 hover:text-amber-300 flex items-center gap-1.5 transition-colors"
                >
                  <span>Issuer Details</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>

        {/* Education Timeline / Cards */}
        <div className="mt-5">
          <div className="flex items-center gap-2 mb-3">
            <GraduationCap className="w-5 h-5 text-indigo-400" />
            <h3 className="text-xl font-bold text-white">Degrees & Formal Education</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {education.map((edu, idx) => (
              <div key={idx} className="glass-card rounded-2xl p-4 sm:p-5 relative overflow-hidden">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="text-xs font-mono px-2.5 py-0.5 rounded-md bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 font-medium">
                    {edu.status}
                  </span>
                  <span className="text-xs font-mono text-slate-400">
                    {edu.period}
                  </span>
                </div>

                <h4 className="text-lg font-bold text-white mb-1">
                  {edu.degree}
                </h4>

                <div className="text-sm font-semibold text-blue-400 mb-2">
                  {edu.institution}
                </div>

                <div className="text-xs text-slate-500 mb-4 flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> {edu.location}
                </div>

                <p className="text-xs sm:text-sm text-slate-400 leading-relaxed border-t border-white/5 pt-3">
                  {edu.details}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
