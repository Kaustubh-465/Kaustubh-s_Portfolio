'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { openSourceContributions, personalInfo } from '../data/portfolioData';
import { OpenSourceCategory } from '../types';
import { Github, ArrowUpRight } from 'lucide-react';

export const OpenSourceSection: React.FC = () => {
  const [filter, setFilter] = useState<OpenSourceCategory>('all');

  const items = openSourceContributions.filter((item) =>
    filter === 'all' ? true : item.category === filter
  );

  const tabs: { id: OpenSourceCategory; label: string }[] = [
    { id: 'all', label: 'All' },
    { id: 'maintained', label: 'Maintained' },
    { id: 'collaboration', label: 'Team Projects' },
    { id: 'tooling', label: 'Tools' },
  ];

  return (
    <section id="opensource" className="py-16 border-t border-white/10 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono-tech pip-text-accent mb-1">04 · Open Source</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              Public Repos &amp; Contributions
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id)}
                className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                  filter === tab.id
                    ? 'pip-badge'
                    : 'bg-white/5 text-slate-300 hover:text-white'
                }`}
              >
                {tab.label}
              </button>
            ))}

            <a
              href={personalInfo.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-mono-tech text-white transition-colors"
            >
              <Github className="w-3.5 h-3.5 pip-text-accent" />
              <span>{personalInfo.handle}</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <AnimatePresence mode="popLayout">
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="hud-panel hud-panel-hover rounded-xl p-6 flex flex-col justify-between gap-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono-tech text-sm font-bold text-white truncate">
                      {item.repo}
                    </span>
                    <span className="px-2 py-0.5 rounded text-[11px] font-medium pip-badge shrink-0">
                      {item.role}
                    </span>
                  </div>

                  <p className="text-xs text-slate-300 leading-relaxed">{item.summary}</p>

                  <ul className="space-y-1">
                    {item.contributions.slice(0, 2).map((line, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="pip-text-accent mt-0.5">•</span>
                        <span>{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-3">
                  <div className="flex flex-wrap gap-1.5">
                    {item.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/5 text-[11px] font-mono-tech text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <a
                    href={item.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium pip-text-accent hover:underline shrink-0"
                  >
                    <span>GitHub</span>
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
