'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { projects } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { ExternalLink, Github, Sparkles, FolderGit2, ArrowUpRight } from 'lucide-react';

interface ProjectsSectionProps {
  currentTrack: RoleTrack;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({ currentTrack }) => {
  const [filter, setFilter] = useState<'all' | RoleTrack>('all');
  const isSwe = currentTrack === 'swe';

  const displayedProjects = projects.filter((project) => {
    if (filter === 'all') return true;
    return project.tracks.includes(filter);
  });

  return (
    <section id="projects" className="py-20 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <h2 className="text-xs uppercase tracking-widest font-bold text-sky-400 mb-2">
            Portfolio Work
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Featured <span className={isSwe ? 'gradient-text-swe' : 'gradient-text-data'}>Projects</span>
          </p>
          <p className="text-sm text-slate-400 mt-3">
            Real-world applications spanning AI Chatbots, RAG Pipelines, E-Commerce Analytics, and Automation.
          </p>
        </div>

        {/* Filter Buttons */}
        <div className="flex justify-center items-center gap-2 mb-12">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              filter === 'all'
                ? 'bg-slate-800 border-slate-600 text-white shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            All Projects ({projects.length})
          </button>
          <button
            onClick={() => setFilter('swe')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              filter === 'swe'
                ? 'bg-sky-950 border-sky-500 text-sky-200 shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            🚀 Software & AI ({projects.filter((p) => p.tracks.includes('swe')).length})
          </button>
          <button
            onClick={() => setFilter('data')}
            className={`px-4 py-2 rounded-full text-xs font-semibold border transition-all ${
              filter === 'data'
                ? 'bg-emerald-950 border-emerald-500 text-emerald-200 shadow-md'
                : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:text-slate-200'
            }`}
          >
            📊 Data Analytics ({projects.filter((p) => p.tracks.includes('data')).length})
          </button>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {displayedProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.4 }}
                className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between relative group"
              >
                <div>
                  {/* Top Bar: Icon & Badges */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-sky-400">
                      <FolderGit2 className="w-5 h-5" />
                    </div>
                    <div className="flex items-center gap-2">
                      {project.featured && (
                        <span className="inline-flex items-center gap-1 text-[10px] uppercase font-extrabold px-2.5 py-1 rounded-full bg-amber-500/10 text-amber-300 border border-amber-500/30">
                          <Sparkles className="w-3 h-3" />
                          Featured
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Description */}
                  <h3 className="text-xl font-bold text-white mb-2 group-hover:text-sky-300 transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-xs text-slate-300 mb-4 leading-relaxed">
                    {project.description}
                  </p>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-2 mb-6">
                    {project.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2 text-xs text-slate-400">
                        <span className="text-sky-400 font-bold mt-0.5">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack Pills & Links */}
                <div>
                  <div className="flex flex-wrap gap-1.5 mb-6 pt-4 border-t border-slate-800/80">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-1 rounded-md bg-slate-900 text-[11px] font-medium text-slate-300 border border-slate-800"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-3 pt-2">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition-colors shadow-sm"
                      >
                        <span>Live Demo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    )}

                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-slate-900 hover:bg-slate-800 text-slate-200 border border-slate-800 text-xs font-semibold transition-colors"
                    >
                      <Github className="w-3.5 h-3.5" />
                      <span>Code Repository</span>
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
