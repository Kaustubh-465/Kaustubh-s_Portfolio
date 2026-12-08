'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-16 border-t border-white/10 bg-black/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono-tech pip-text-accent mb-1">06 · Experience</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Virtual Simulations</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="hud-panel p-6 rounded-xl space-y-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h3 className="text-base font-bold text-white">{exp.role}</h3>
                  <p className="text-xs pip-text-accent font-medium mt-0.5">
                    {exp.company} {exp.platform ? `· ${exp.platform}` : ''}
                  </p>
                </div>
                <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded bg-white/5 text-slate-300 shrink-0">
                  {exp.period}
                </span>
              </div>

              <ul className="space-y-1.5 text-xs text-slate-300 leading-relaxed">
                {exp.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2">
                    <span className="pip-text-accent mt-0.5">•</span>
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
