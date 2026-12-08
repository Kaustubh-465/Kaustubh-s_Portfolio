'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { ProjectCategory } from '../types';
import { Github, Sparkles, FolderGit2, ArrowUpRight } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const displayedProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.category === filter;
  });

  return (
    <section id="projects" className="py-20 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
            <span>MODULE 05 // DEPLOYED SYSTEMS &amp; DATA BUILDS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Production case studies spanning Supply Chain Analytics, Power BI, E-Commerce Market Intelligence, Local RAG Chatbots, and Systems Engineering.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center gap-2 mb-10">
          <button
            type="button"
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-md text-xs font-mono-tech font-semibold border transition-all ${
              filter === 'all'
                ? 'pip-badge shadow-sm'
                : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
            }`}
          >
            ALL_BUILDS [{projects.length}]
          </button>
          <button
            type="button"
            onClick={() => setFilter('data')}
            className={`px-4 py-2 rounded-md text-xs font-mono-tech font-semibold border transition-all ${
              filter === 'data'
                ? 'pip-badge shadow-sm'
                : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
            }`}
          >
            DATA_&_BI [{projects.filter((p) => p.category === 'data').length}]
          </button>
          <button
            type="button"
            onClick={() => setFilter('swe')}
            className={`px-4 py-2 rounded-md text-xs font-mono-tech font-semibold border transition-all ${
              filter === 'swe'
                ? 'pip-badge shadow-sm'
                : 'bg-black/40 border-white/10 text-slate-400 hover:text-white hover:border-white/25'
            }`}
          >
            SWE_&_AI [{projects.filter((p) => p.category === 'swe').length}]
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                className="hud-panel hud-panel-hover hud-corners rounded-xl p-6 flex flex-col justify-between group"
              >
                <div>
                  {/* Top Bar */}
                  <div className="flex items-center justify-between gap-2 pb-4 mb-4 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="p-2 rounded-lg bg-black/60 border border-white/10 pip-text-accent">
                        <FolderGit2 className="w-4 h-4" />
                      </div>
                      <span className="text-[11px] font-mono-tech uppercase text-slate-400">
                        {project.category === 'data' ? 'DATA_NODE' : 'SYS_NODE'}
                      </span>
                    </div>

                    {project.featured && (
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono-tech uppercase font-bold px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-400/40">
                        <Sparkles className="w-3 h-3" />
                        FEATURED
                      </span>
                    )}
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-lg font-bold text-white mb-2 group-hover:pip-text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights */}
                  <ul className="space-y-1.5 mb-5">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="font-mono-tech pip-text-accent mt-0.5">&gt;</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-white/10">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-black/50 text-[11px] font-mono-tech text-slate-300 border border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg pip-btn-primary text-xs font-mono-tech font-bold uppercase transition-all"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-black/60 hover:bg-black text-slate-200 border border-white/15 hover:border-white/35 text-xs font-mono-tech font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5 pip-text-accent" />
                      <span>Repository</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};
