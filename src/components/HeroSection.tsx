'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, products, openSourceContributions, projects } from '../data/portfolioData';
import { Github, Linkedin, Mail, ArrowRight, Download, MapPin } from 'lucide-react';

export const HeroSection: React.FC = () => {
  return (
    <section className="relative pt-28 pb-16 sm:pt-36 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left Column */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 space-y-5"
          >
            <div className="inline-flex items-center gap-2 text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-current pip-text-accent" />
              <span>Available for Data Analyst &amp; Software Engineering roles</span>
              <span className="text-slate-600 hidden sm:inline">•</span>
              <span className="hidden sm:inline-flex items-center gap-1 text-slate-400">
                <MapPin className="w-3.5 h-3.5" />
                {personalInfo.location}
              </span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white">
                {personalInfo.name}
              </h1>
              <p className="mt-2 text-lg sm:text-xl font-medium pip-text-accent">
                {personalInfo.title}
              </p>
            </div>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl leading-relaxed">
              {personalInfo.subTitle}
            </p>

            {/* Clean Action Row */}
            <div className="flex flex-wrap items-center gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-semibold text-xs sm:text-sm pip-btn-primary transition-colors"
              >
                <span>View Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#resumes"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg font-medium text-xs sm:text-sm bg-white/5 hover:bg-white/10 border border-white/10 text-white transition-colors"
              >
                <Download className="w-4 h-4 pip-text-accent" />
                <span>Resumes</span>
              </a>

              <div className="flex items-center gap-2 pl-1">
                <a
                  href={personalInfo.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                  aria-label="GitHub"
                >
                  <Github className="w-4 h-4" />
                </a>
                <a
                  href={personalInfo.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                  aria-label="LinkedIn"
                >
                  <Linkedin className="w-4 h-4" />
                </a>
                <a
                  href={`mailto:${personalInfo.email}`}
                  className="p-2.5 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-slate-300 hover:text-white transition-colors"
                  aria-label="Email"
                >
                  <Mail className="w-4 h-4" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Clean Compact Summary Card */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="hud-panel rounded-xl p-6 space-y-5">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <span className="font-mono-tech text-xs font-semibold pip-text-accent">
                  {personalInfo.brand} // Focus Areas
                </span>
                <span className="text-xs text-slate-400">B.Tech CSE &apos;27</span>
              </div>

              <div className="space-y-3 text-xs sm:text-sm">
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-white">Data &amp; BI</span>
                  <span className="text-slate-400 text-right">Power BI, SQL, Excel, Python</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-white">AI &amp; RAG</span>
                  <span className="text-slate-400 text-right">FastAPI, ChromaDB, Ollama</span>
                </div>
                <div className="flex items-start justify-between gap-4">
                  <span className="font-medium text-white">Software &amp; Games</span>
                  <span className="text-slate-400 text-right">Python, C++, Unity, Godot</span>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3 pt-4 border-t border-white/10 text-center">
                <a
                  href="#projects"
                  className="py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] transition-colors"
                >
                  <div className="text-lg font-mono-tech font-bold pip-text-accent">
                    {projects.length}
                  </div>
                  <div className="text-[11px] text-slate-400">Projects</div>
                </a>
                <a
                  href="#products"
                  className="py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] transition-colors"
                >
                  <div className="text-lg font-mono-tech font-bold pip-text-accent">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-slate-400">Products</div>
                </a>
                <a
                  href="#opensource"
                  className="py-2 rounded-lg bg-white/[0.03] hover:bg-white/[0.07] transition-colors"
                >
                  <div className="text-lg font-mono-tech font-bold pip-text-accent">
                    {openSourceContributions.length}
                  </div>
                  <div className="text-[11px] text-slate-400">Open Source</div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
