'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';
import { Cpu, Code2, Database, Brain, Wrench, CheckCircle2 } from 'lucide-react';

export const SkillsSection: React.FC = () => {
  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Programming Languages':
        return <Code2 className="w-5 h-5 pip-text-accent" />;
      case 'AI & Automation':
        return <Brain className="w-5 h-5 pip-text-accent" />;
      case 'Data & Analytics':
        return <Database className="w-5 h-5 pip-text-accent" />;
      case 'Core Computer Science':
        return <Cpu className="w-5 h-5 pip-text-accent" />;
      default:
        return <Wrench className="w-5 h-5 pip-text-accent" />;
    }
  };

  return (
    <section id="skills" className="py-20 relative bg-black/25 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
            <span>MODULE 02 // S.P.E.C.I.A.L. CAPABILITY MATRIX</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical <span className="gradient-text">Proficiencies</span>
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Core competencies spanning Data Analytics, Power BI, SQL, Python, Local AI/RAG pipelines, and Systems Engineering.
          </p>
        </div>

        {/* Skill Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              className="hud-panel hud-panel-hover hud-corners p-6 rounded-xl"
            >
              <div className="flex items-center justify-between gap-3 mb-5 pb-3 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10">
                    {getCategoryIcon(cat.category)}
                  </div>
                  <h3 className="font-bold text-white text-base">{cat.category}</h3>
                </div>
                <span className="text-[10px] font-mono-tech text-slate-400">{cat.code}</span>
              </div>

              <div className="flex flex-wrap gap-2">
                {cat.skills.map((skill) => (
                  <div
                    key={skill.name}
                    className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded text-xs font-mono-tech border transition-all ${
                      skill.isPrimary
                        ? 'pip-badge font-semibold'
                        : 'bg-black/50 border-white/10 text-slate-300 hover:border-white/25'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 ${
                        skill.isPrimary ? 'pip-text-accent' : 'text-slate-500'
                      }`}
                    />
                    <span>{skill.name}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
