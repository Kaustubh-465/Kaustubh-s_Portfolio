'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { ProjectCategory } from '../types';
import { Github, ArrowUpRight } from 'lucide-react';

export const ProjectsSection: React.FC = () => {
  const [filter, setFilter] = useState<ProjectCategory>('all');

  const displayedProjects = projects.filter((project) =>
    filter === 'all' ? true : project.category === filter
  );

  return (
    <section id="projects" className="py-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-xs font-mono-tech pip-text-accent mb-1">05 · Projects</p>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">Featured Work</h2>
          </div>

          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              onClick={() => setFilter('all')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filter === 'all'
                  ? 'pip-badge'
                  : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              All ({projects.length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('data')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filter === 'data'
                  ? 'pip-badge'
                  : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              Data Analytics ({projects.filter((p) => p.category === 'data').length})
            </button>
            <button
              type="button"
              onClick={() => setFilter('swe')}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                filter === 'swe'
                  ? 'pip-badge'
                  : 'bg-white/5 text-slate-300 hover:text-white'
              }`}
            >
              Software &amp; AI ({projects.filter((p) => p.category === 'swe').length})
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.97 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.25 }}
                className="hud-panel hud-panel-hover rounded-xl p-6 flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-mono-tech pip-text-accent">
                      {project.category === 'data' ? 'Data Analytics' : 'Software & AI'}
                    </span>
                    {project.featured && (
                      <span className="text-[11px] px-2 py-0.5 rounded bg-amber-500/15 text-amber-300">
                        Featured
                      </span>
                    )}
                  </div>

                  <h3 className="text-base font-bold text-white leading-snug">{project.title}</h3>
                  <p className="text-xs text-slate-300 leading-relaxed">{project.description}</p>
                </div>

                <div className="space-y-4">
                  <div className="flex flex-wrap gap-1.5">
                    {project.technologies.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded bg-white/5 text-[11px] font-mono-tech text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-2.5 pt-2 border-t border-white/10">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg pip-btn-primary text-xs font-semibold transition-colors"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code</span>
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
