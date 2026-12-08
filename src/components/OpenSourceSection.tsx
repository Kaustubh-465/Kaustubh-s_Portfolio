'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { openSourceContributions, personalInfo } from '../data/portfolioData';
import { OpenSourceCategory } from '../types';
import { GitPullRequest, GitBranch, Github, ArrowUpRight, Code2, Scale } from 'lucide-react';

export const OpenSourceSection: React.FC = () => {
  const [filter, setFilter] = useState<OpenSourceCategory>('all');

  const items = openSourceContributions.filter((item) => {
    if (filter === 'all') return true;
    return item.category === filter;
  });

  const tabs: { id: OpenSourceCategory; label: string; count: number }[] = [
    { id: 'all', label: 'ALL_CONTRIB', count: openSourceContributions.length },
    {
      id: 'maintained',
      label: 'MAINTAINED',
      count: openSourceContributions.filter((i) => i.category === 'maintained').length,
    },
    {
      id: 'collaboration',
      label: 'TEAM_&_PRs',
      count: openSourceContributions.filter((i) => i.category === 'collaboration').length,
    },
    {
      id: 'tooling',
      label: 'OPEN_TOOLING',
      count: openSourceContributions.filter((i) => i.category === 'tooling').length,
    },
  ];

  return (
    <section id="opensource" className="py-20 relative border-t border-white/10 bg-black/25">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + GitHub Telemetry Strip */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
              <GitPullRequest className="w-3.5 h-3.5" />
              <span>MODULE 04 // OPEN SOURCE REGISTRY</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
              Open Source <span className="gradient-text">Contributions</span>
            </h2>
            <p className="text-sm text-slate-400 mt-2 max-w-2xl">
              Public repositories, collaborative AI builds, and reusable analytics &amp; engineering modules released for the developer community.
            </p>
          </div>

          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hud-panel hud-panel-hover px-4 py-3 rounded-lg inline-flex items-center gap-3 self-start lg:self-auto"
          >
            <div className="p-2 rounded bg-black/60 border border-white/10 pip-text-accent">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <div className="text-[10px] font-mono-tech uppercase text-slate-400">
                GITHUB_HANDLE
              </div>
              <div className="text-sm font-mono-tech font-bold text-white flex items-center gap-1.5">
                <span>{personalInfo.handle}</span>
                <ArrowUpRight className="w-3.5 h-3.5 pip-text-accent" />
              </div>
            </div>
          </a>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`px-4 py-2 rounded-md text-xs font-mono-tech font-semibold border transition-all ${
                filter === tab.id
                  ? 'pip-badge shadow-sm'
                  : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
              }`}
            >
              {tab.label} [{tab.count}]
            </button>
          ))}
        </div>

        {/* Contribution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="hud-panel hud-panel-hover hud-corners rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Repo Header */}
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2 min-w-0">
                      <GitBranch className="w-4 h-4 pip-text-accent shrink-0" />
                      <span className="font-mono-tech text-sm font-bold text-white truncate group-hover:pip-text-accent transition-colors">
                        {item.repo}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech uppercase pip-badge">
                        {item.role}
                      </span>
                      <span className="px-2 py-0.5 rounded text-[10px] font-mono-tech uppercase bg-black/60 border border-white/10 text-slate-300">
                        {item.status}
                      </span>
                    </div>
                  </div>

                  {/* Metadata Line */}
                  <div className="flex flex-wrap items-center gap-4 text-[11px] font-mono-tech text-slate-400 mb-3">
                    <span className="inline-flex items-center gap-1">
                      <Code2 className="w-3.5 h-3.5 pip-text-accent" />
                      {item.language}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Scale className="w-3.5 h-3.5 pip-text-accent" />
                      {item.license}
                    </span>
                    {item.prOrReleaseLabel && (
                      <span className="text-slate-300">[{item.prOrReleaseLabel}]</span>
                    )}
                  </div>

                  {/* Summary */}
                  <p className="text-xs text-slate-300 leading-relaxed mb-4">{item.summary}</p>

                  {/* Contribution Bullets */}
                  <ul className="space-y-1.5 mb-5">
                    {item.contributions.map((line, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="font-mono-tech pip-text-accent mt-0.5">&gt;</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Action */}
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-black/50 border border-white/10 text-[11px] font-mono-tech text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-black/60 hover:bg-black border border-white/15 hover:border-white/35 text-xs font-mono-tech font-semibold text-white transition-all"
                  >
                    <Github className="w-3.5 h-3.5 pip-text-accent" />
                    <span>Inspect Repo</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
