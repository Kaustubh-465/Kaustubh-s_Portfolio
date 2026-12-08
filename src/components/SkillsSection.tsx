'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillCategories } from '../data/portfolioData';

export const SkillsSection: React.FC = () => {
  return (
    <section id="skills" className="py-16 border-t border-white/10 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono-tech pip-text-accent mb-1">02 · Skills</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Technical Stack</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
          {skillCategories.map((cat, idx) => (
            <motion.div
              key={cat.category}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="hud-panel p-5 rounded-xl"
            >
              <h3 className="font-semibold text-white text-sm mb-3">{cat.category}</h3>

              <div className="flex flex-wrap gap-1.5">
                {cat.skills.map((skill) => (
                  <span
                    key={skill.name}
                    className={`px-2.5 py-1 rounded text-xs ${
                      skill.isPrimary
                        ? 'pip-badge font-medium'
                        : 'bg-white/5 text-slate-300 border border-white/5'
                    }`}
                  >
                    {skill.name}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
