'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';

export const AboutSection: React.FC = () => {
  const edu = personalInfo.education[0];

  return (
    <section id="about" className="py-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono-tech pip-text-accent mb-1">01 · About</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Background &amp; Education</h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35 }}
            className="lg:col-span-7 hud-panel p-6 rounded-xl flex flex-col justify-between gap-6"
          >
            <p className="text-slate-300 leading-relaxed text-sm sm:text-base">
              {personalInfo.summary}
            </p>

            <div className="grid grid-cols-3 gap-4 pt-4 border-t border-white/10 text-xs">
              <div>
                <p className="text-slate-400">Focus</p>
                <p className="font-semibold text-white mt-0.5">Analytics &amp; Systems</p>
              </div>
              <div>
                <p className="text-slate-400">CGPA</p>
                <p className="font-mono-tech font-semibold pip-text-accent mt-0.5">7.34 / 10</p>
              </div>
              <div>
                <p className="text-slate-400">Location</p>
                <p className="font-semibold text-white mt-0.5">Maharashtra, IN</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.35, delay: 0.05 }}
            className="lg:col-span-5 hud-panel p-6 rounded-xl space-y-4"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-sm font-bold text-white">{edu.degree}</h3>
                <p className="text-xs text-slate-400 mt-1">{edu.institution}</p>
              </div>
              <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded pip-badge shrink-0">
                {edu.year}
              </span>
            </div>

            <div className="flex flex-wrap gap-4 text-xs pt-3 border-t border-white/10">
              {edu.grades?.map((g) => (
                <div key={g.label}>
                  <span className="text-slate-400">{g.label}: </span>
                  <span className="font-mono-tech font-semibold pip-text-accent">{g.value}</span>
                </div>
              ))}
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2">
              {edu.coursework?.map((course) => (
                <span
                  key={course}
                  className="px-2.5 py-1 rounded bg-white/5 text-[11px] text-slate-300"
                >
                  {course}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
