'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { Cpu, Code2, Database, Brain, Wrench, CheckCircle2 } from 'lucide-react';

interface SkillsSectionProps {
  currentTrack: RoleTrack;
}

export const SkillsSection: React.FC<SkillsSectionProps> = ({ currentTrack }) => {
  const isSwe = currentTrack === 'swe';

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages':
        return <Code2 className="w-5 h-5 text-sky-400" />;
      case 'AI & Automation':
        return <Brain className="w-5 h-5 text-purple-400" />;
      case 'Data & Analytics':
        return <Database className="w-5 h-5 text-emerald-400" />;
      case 'Core Computer Science':
        return <Cpu className="w-5 h-5 text-indigo-400" />;
      default:
        return <Wrench className="w-5 h-5 text-amber-400" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-bold text-sky-400 mb-2">
            Technical Stack
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Skills & <span className={isSwe ? 'gradient-text-swe' : 'gradient-text-data'}>Proficiencies</span>
          </p>
          <p className="text-sm text-slate-400 mt-3">
            {isSwe
              ? 'Highlighted skills focused on AI systems, RAG, full-stack APIs, and system programming.'
              : 'Highlighted skills focused on data cleaning pipelines, statistical analytics, EDA, and dashboards.'}
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => {
            const isTargeted = cat.trackTarget === 'all' || cat.trackTarget === currentTrack;

            return (
              <motion.div
                key={cat.category}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className={`glass-card p-6 rounded-2xl transition-all duration-300 ${
                  isTargeted ? 'border-slate-700/80 shadow-lg' : 'opacity-60 border-slate-800/40'
                }`}
              >
                <div className="flex items-center gap-3 mb-5 pb-3 border-b border-slate-800">
                  <div className="p-2.5 rounded-xl bg-slate-900 border border-slate-800">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <div>
                    <h3 className="font-bold text-white text-base">{cat.category}</h3>
                    {cat.trackTarget !== 'all' && (
                      <span className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        {cat.trackTarget === 'swe' ? 'Software & AI Focus' : 'Data Focus'}
                      </span>
                    )}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2.5">
                  {cat.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium border transition-all ${
                        skill.isPrimary && isTargeted
                          ? isSwe
                            ? 'bg-sky-950/80 border-sky-500/40 text-sky-200 shadow-sm shadow-sky-500/10'
                            : 'bg-emerald-950/80 border-emerald-500/40 text-emerald-200 shadow-sm shadow-emerald-500/10'
                          : 'bg-slate-900/90 border-slate-800 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <CheckCircle2
                        className={`w-3.5 h-3.5 ${
                          skill.isPrimary && isTargeted
                            ? isSwe
                              ? 'text-sky-400'
                              : 'text-emerald-400'
                            : 'text-slate-500'
                        }`}
                      />
                      <span>{skill.name}</span>
                    </div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
