'use client';

import React from 'react';
import { ArrowUp, Github, Linkedin, Mail } from 'lucide-react';
import { personalInfo } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-10 bg-black/80 border-t border-white/10 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg pip-btn-primary flex items-center justify-center font-mono-tech font-extrabold text-sm">
            KD
          </div>
          <div>
            <p className="text-white font-mono-tech font-bold text-sm">
              {personalInfo.brand}{' '}
              <span className="text-slate-400 font-normal">// {personalInfo.name}</span>
            </p>
            <p className="text-[11px] font-mono-tech text-slate-400">
              PIP-DECK OS v2.6 • PRODUCTS &amp; OPEN SOURCE HUB
            </p>
          </div>
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap justify-center items-center gap-2 text-[11px] font-mono-tech">
          <span>BUILT_WITH:</span>
          <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
            Next.js
          </span>
          <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
            Tailwind
          </span>
          <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
            Framer Motion
          </span>
          <span className="px-2 py-0.5 rounded bg-black/60 border border-white/10 text-slate-300">
            TypeScript
          </span>
        </div>

        {/* Socials & Back to top */}
        <div className="flex items-center gap-3">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-black/60 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-colors"
            aria-label="GitHub"
          >
            <Github className="w-4 h-4" />
          </a>
          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-black/60 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-colors"
            aria-label="LinkedIn"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          <a
            href={`mailto:${personalInfo.email}`}
            className="p-2 rounded-lg bg-black/60 border border-white/10 hover:border-white/30 text-slate-300 hover:text-white transition-colors"
            aria-label="Email"
          >
            <Mail className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={scrollToTop}
            className="p-2 rounded-lg pip-badge hover:brightness-125 transition-all ml-1"
            title="Back to Top"
            aria-label="Back to Top"
          >
            <ArrowUp className="w-4 h-4" />
          </button>
        </div>
      </div>
    </footer>
  );
};
