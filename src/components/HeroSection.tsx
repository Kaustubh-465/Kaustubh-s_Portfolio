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
  Terminal,
  ArrowRight,
  Download,
  Activity,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const telemetryBars = [
    { label: 'DATA & BI ANALYTICS', code: 'SQL / DAX / EDA', value: 92 },
    { label: 'AI & LOCAL RAG', code: 'CHROMA / OLLAMA / FASTAPI', value: 90 },
    { label: 'SYSTEMS & BACKEND', code: 'PYTHON / C++ / DOCKER', value: 88 },
    { label: 'PRODUCT & OSS SHIPPING', code: 'TEMPLATES / TOOLS / PRs', value: 86 },
  ];

  return (
    <section className="relative pt-28 pb-16 sm:pt-32 sm:pb-24 overflow-hidden">
      {/* Subtle Ambient Phosphor Glow */}
      <div
        className="absolute top-20 left-1/2 -translate-x-1/2 w-[540px] h-[340px] rounded-full blur-[140px] pointer-events-none opacity-25"
        style={{ background: 'var(--pip-accent)' }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Top Device Telemetry Bar */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="flex flex-wrap items-center justify-between gap-3 px-4 py-2.5 rounded-lg hud-panel mb-8 text-[11px] font-mono-tech"
        >
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 pip-text-accent font-bold">
              <span className="w-2 h-2 rounded-full bg-current animate-pulse" />
              SYS_STATUS: ONLINE
            </span>
            <span className="text-slate-500 hidden sm:inline">|</span>
            <span className="text-slate-300 flex items-center gap-1">
              <MapPin className="w-3 h-3 pip-text-accent" />
              {personalInfo.location}
            </span>
          </div>

          <div className="flex items-center gap-3 text-slate-400">
            <span>UNIT: {personalInfo.brand}</span>
            <span className="hidden sm:inline text-slate-500">|</span>
            <span className="hidden sm:inline pip-text-accent">B.TECH CSE (2023–2027)</span>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          {/* Left Column: Identity & Mission */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-xs font-mono-tech pip-badge">
              <Terminal className="w-3.5 h-3.5" />
              <span>BOOT_SEQUENCE // {personalInfo.brand}</span>
            </div>

            <div>
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.08]">
                {personalInfo.name}
                <span className="pip-text-accent font-mono-tech pip-cursor ml-1">_</span>
              </h1>
              <p className="mt-3 text-lg sm:text-2xl font-mono-tech font-semibold pip-glow-text">
                &gt; {personalInfo.title}
              </p>
            </div>

            <p className="text-base text-slate-300 max-w-2xl leading-relaxed">
              {personalInfo.subTitle}
            </p>

            {/* Primary Tactical Action Buttons */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#products"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono-tech font-bold text-xs uppercase tracking-wide pip-btn-primary transition-all"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Browse Products</span>
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#opensource"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg font-mono-tech font-semibold text-xs uppercase tracking-wide bg-black/60 hover:bg-black border border-white/20 hover:border-white/40 text-white transition-all"
              >
                <GitPullRequest className="w-4 h-4 pip-text-accent" />
                <span>Open Source</span>
              </a>

              <a
                href="#projects"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-mono-tech font-semibold text-xs uppercase tracking-wide bg-black/40 hover:bg-black/70 border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <span>Projects</span>
              </a>

              <a
                href="#resumes"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-lg font-mono-tech font-semibold text-xs uppercase tracking-wide bg-black/40 hover:bg-black/70 border border-white/10 text-slate-300 hover:text-white transition-all"
              >
                <Download className="w-3.5 h-3.5 pip-text-accent" />
                <span>CV</span>
              </a>
            </div>

            {/* Social Uplinks */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href={personalInfo.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-mono-tech text-slate-300 hover:text-white transition-all"
              >
                <Github className="w-4 h-4 pip-text-accent" />
                <span>GitHub</span>
              </a>
              <a
                href={personalInfo.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-mono-tech text-slate-300 hover:text-white transition-all"
              >
                <Linkedin className="w-4 h-4 pip-text-accent" />
                <span>LinkedIn</span>
              </a>
              <a
                href={`mailto:${personalInfo.email}`}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-black/50 border border-white/10 hover:border-white/30 text-xs font-mono-tech text-slate-300 hover:text-white transition-all"
              >
                <Mail className="w-4 h-4 pip-text-accent" />
                <span>Email</span>
              </a>
            </div>
          </motion.div>

          {/* Right Column: Modernized Pip-Boy Diagnostics Panel */}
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
                    SYSTEM_DIAGNOSTICS
                  </span>
                </div>
                <span className="text-[10px] font-mono-tech px-2 py-0.5 rounded pip-badge flex items-center gap-1">
                  <Activity className="w-3 h-3" />
                  LIVE
                </span>
              </div>

              {/* Capability Gauges */}
              <div className="space-y-3.5">
                {telemetryBars.map((bar) => (
                  <div key={bar.label} className="space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] font-mono-tech">
                      <span className="text-slate-200 font-semibold">{bar.label}</span>
                      <span className="pip-text-accent">{bar.value}%</span>
                    </div>
                    <div className="h-2 rounded-sm bg-black/70 border border-white/10 overflow-hidden p-0.5">
                      <div
                        className="h-full rounded-[1px]"
                        style={{
                          width: `${bar.value}%`,
                          background: 'linear-gradient(90deg, var(--pip-accent-dim), var(--pip-accent-bright))',
                          boxShadow: '0 0 10px rgba(var(--pip-accent-rgb), 0.5)',
                        }}
                      />
                    </div>
                    <div className="text-[10px] font-mono-tech text-slate-500">{bar.code}</div>
                  </div>
                ))}
              </div>

              {/* Quick Inventory Counters */}
              <div className="grid grid-cols-3 gap-2.5 pt-3 border-t border-white/10">
                <a
                  href="#products"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {products.length}
                  </div>
                  <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                    Products
                  </div>
                </a>
                <a
                  href="#opensource"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {openSourceContributions.length}
                  </div>
                  <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                    OSS Repos
                  </div>
                </a>
                <a
                  href="#projects"
                  className="bg-black/50 border border-white/10 hover:border-white/30 rounded-lg p-3 text-center transition-colors"
                >
                  <div className="text-lg font-mono-tech font-extrabold pip-glow-text">
                    {projects.length}
                  </div>
                  <div className="text-[10px] font-mono-tech text-slate-400 uppercase">
                    Builds
                  </div>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
