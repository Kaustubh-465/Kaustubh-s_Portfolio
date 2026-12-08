'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo, products, openSourceContributions, projects } from '../data/portfolioData';
import {
  ShoppingBag,
  GitPullRequest,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Cpu,
  ArrowRight,
  Download,
  GraduationCap,
  Layers,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const focusAreas = [
    {
      title: 'Data Analytics & BI',
      detail: 'Power BI (DAX), SQL, Excel, Python EDA & dashboards',
    },
    {
      title: 'AI & Local RAG Systems',
      detail: 'FastAPI, ChromaDB, Ollama & multimodal LLM apps',
    },
    {
      title: 'Software & Developer Tools',
      detail: 'Python, C++, Docker, REST APIs & multithreaded utilities',
    },
  ];

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      {/* Subtle Ambient Phosphor Glow */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full blur-[140px] pointer-events-none opacity-25"
        style={{ background: 'var(--pip-accent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Status Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg hud-panel mb-8 text-xs"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-2 pip-text-accent font-semibold">
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              Available for Software Engineer &amp; Data Analyst Roles
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span className="flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 pip-text-accent" />
              {personalInfo.location}
            </span>
            <span className="hidden sm:flex items-center gap-1.5">
              <GraduationCap className="w-3.5 h-3.5 pip-text-accent" />
              B.Tech CSE (2023–2027)
            </span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Clear Introduction & Actions */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono-tech pip-badge">
              <span>{personalInfo.brand} — Portfolio, Products &amp; Open Source</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                Hi, I&apos;m {personalInfo.name}
                <span className="pip-text-accent font-mono-tech pip-cursor ml-1">_</span>
              </h1>
              <p className="mt-3 text-xl sm:text-2xl font-semibold pip-glow-text">
                {personalInfo.title}
              </p>
            </div>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              {personalInfo.subTitle}
            </p>

            {/* Primary Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-xs sm:text-sm pip-btn-primary transition-all"
              >
                <Layers className="w-4 h-4" />
                <span>View My Projects</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-semibold text-xs sm:text-sm bg-black/60 hover:bg-black border border-white/20 hover:border-white/40 text-white transition-all"
              >
                <ShoppingBag className="w-4 h-4 pip-text-accent" />
                <span>Upcoming Products</span>
              </a>

              <a
                href="#opensource"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-xs sm:text-sm bg-black/40 hover:bg-black/70 border border-white/10 text-slate-200 hover:text-white transition-all"
              >
                <GitPullRequest className="w-4 h-4 pip-text-accent" />
                <span>Open Source</span>
              </a>

              <a
                href="#resumes"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-medium text-xs sm:text-sm bg-black/40 hover:bg-black/70 border border-white/10 text-slate-200 hover:text-white transition-all"
              >
                <Download className="w-4 h-4 pip-text-accent" />
                <span>Resumes</span>
              </a>
            </div>

            {/* Social Links */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-medium text-slate-200 hover:text-white transition-all"
              >
                <Github className="w-4 h-4 pip-text-accent" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-medium text-slate-200 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4 pip-text-accent" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-medium text-slate-200 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 pip-text-accent" />
                <span>Email Me</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Clear "At a Glance" Handheld Device Summary */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="lg:col-span-5"
          >
            <div className="hud-panel hud-corners rounded-xl p-6 space-y-5">
              {/* Panel Header */}
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <div className="flex items-center gap-2">
                  <Cpu className="w-4 h-4 pip-text-accent" />
                  <span className="font-mono-tech text-xs font-bold uppercase tracking-wider text-white">
                    What You&apos;ll Find Here
                  </span>
                </div>
                <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded pip-badge">
                  Overview
                </span>
              </div>

              {/* Plain-English Focus Areas */}
              <div className="space-y-3">
                {focusAreas.map((area) => (
                  <div
                    key={area.title}
                    className="bg-black/50 border border-white/10 rounded-lg p-3.5"
                  >
                    <div className="text-sm font-semibold text-white">{area.title}</div>
                    <div className="text-xs text-slate-400 mt-0.5">{area.detail}</div>
                  </div>
                ))}
              </div>

              {/* Quick Section Jump Cards */}
              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/10">
                <a
                  href="#projects"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {projects.length}
                  </div>
                  <div className="text-[11px] text-slate-300">Projects</div>
                </a>
                <a
                  href="#products"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {products.length}
                  </div>
                  <div className="text-[11px] text-slate-300">Products</div>
                </a>
                <a
                  href="#opensource"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {openSourceContributions.length}
                  </div>
                  <div className="text-[11px] text-slate-300">Open Source</div>
                </a>
              </div>

              <p className="text-[11px] text-slate-400 text-center pt-1">
                Switch screen colors in the top bar, or press <span className="font-mono-tech pip-text-accent">Ctrl+K</span> to jump anywhere.
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
