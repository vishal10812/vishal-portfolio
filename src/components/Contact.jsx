import React, { useState } from 'react';
import { Check, Copy, Mail, MapPin, Phone } from 'lucide-react';
import confetti from 'canvas-confetti';
import { Github, Linkedin, WhatsApp } from './SocialIcons';
import { portfolioData } from '../data/portfolioData';

export default function Contact() {
  const [copiedType, setCopiedType] = useState(null);

  const handleCopy = (text, type) => {
    navigator.clipboard.writeText(text);
    setCopiedType(type);

    confetti({
      particleCount: 25,
      spread: 40,
      origin: { y: 0.8 }
    });

    setTimeout(() => {
      setCopiedType(null);
    }, 2500);
  };

  const contactCards = [
    {
      key: 'email',
      icon: <Mail className="w-5 h-5" />,
      label: 'Email Address',
      value: portfolioData.personal.email,
      color: 'emerald'
    },
    {
      key: 'phone',
      icon: <WhatsApp className="w-5 h-5" />,
      label: 'Phone & WhatsApp',
      value: portfolioData.personal.phone,
      color: 'emerald'
    },
    {
      key: 'location',
      icon: <MapPin className="w-5 h-5" />,
      label: 'Location',
      value: portfolioData.personal.location,
      color: 'purple'
    }
  ];

  return (
    <section id="contact" className="py-8 sm:py-10 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-6">
          <span className="text-xs font-mono tracking-wider uppercase text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 px-3 py-1 rounded-full">
            Let's Collaborate
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-white mt-2 tracking-tight">
            Get in <span className="gradient-text">Touch</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base mt-2">
            Have an open role, an exciting project, or want to discuss full-stack engineering? Reach out directly.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {contactCards.map((card) => (
            <div
              key={card.key}
              className="glass-card rounded-2xl p-5 flex flex-col justify-between"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className={`p-2.5 rounded-xl ${
                  card.color === 'purple'
                    ? 'bg-purple-500/10 border border-purple-500/20 text-purple-400'
                    : 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
                }`}>
                  {card.icon}
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">{card.label}</div>
                  <div className="text-sm font-semibold text-white break-all">{card.value}</div>
                </div>
              </div>

              {card.key === 'email' && (
                <div className="flex gap-2">
                  <button
                    onClick={() => handleCopy(portfolioData.personal.email, 'email')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5"
                  >
                    {copiedType === 'email'
                      ? <><Check className="w-3.5 h-3.5 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                      : <><Copy className="w-3.5 h-3.5" /><span>Copy Email</span></>}
                  </button>
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>Compose</span>
                  </a>
                </div>
              )}

              {card.key === 'phone' && (
                <div className="flex gap-2">
                  <a
                    href={portfolioData.personal.socials.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-2 px-3 rounded-lg text-xs font-semibold bg-emerald-600 hover:bg-emerald-500 text-white"
                  >
                    <WhatsApp className="w-4 h-4" />
                    <span>WhatsApp</span>
                  </a>
                  <button
                    onClick={() => handleCopy(portfolioData.personal.phone, 'phone')}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg text-xs font-medium bg-white/5 hover:bg-white/10 text-slate-300 border border-white/5"
                  >
                    {copiedType === 'phone'
                      ? <><Check className="w-3.5 h-3.5 text-emerald-400" /><span className="text-emerald-400">Copied!</span></>
                      : <><Copy className="w-3.5 h-3.5" /><span>Copy</span></>}
                  </button>
                </div>
              )}

              {card.key === 'location' && (
                <div className="mt-auto pt-1">
                  <span className="text-xs text-slate-400">Available for opportunities in India</span>
                </div>
              )}
            </div>
          ))}

          <div className="glass-card rounded-2xl p-5 md:col-span-2 lg:col-span-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-blue-500/10 border border-blue-500/20 text-blue-400">
                  <Linkedin className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">Professional Network</div>
                  <div className="text-sm font-semibold text-white">LinkedIn</div>
                </div>
              </div>
              <a
                href={portfolioData.personal.socials.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-xs font-semibold bg-[#0077b5]/20 hover:bg-[#0077b5]/30 text-[#0077b5] border border-[#0077b5]/40 transition-colors"
              >
                <Linkedin className="w-4 h-4" />
                <span>Connect on LinkedIn</span>
              </a>
            </div>
          </div>

          <div className="glass-card rounded-2xl p-5 md:col-span-2 lg:col-span-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-slate-500/10 border border-slate-500/20 text-slate-300">
                  <Github className="w-5 h-5" />
                </div>
                <div>
                  <div className="text-[11px] uppercase tracking-wide text-slate-400">Code Repository</div>
                  <div className="text-sm font-semibold text-white">GitHub</div>
                </div>
              </div>
              <a
                href={portfolioData.personal.socials.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 py-2.5 px-5 rounded-xl text-xs font-semibold bg-slate-500/10 hover:bg-slate-500/20 text-slate-200 border border-slate-400/30 transition-colors"
              >
                <Github className="w-4 h-4" />
                <span>Visit GitHub Profile</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
