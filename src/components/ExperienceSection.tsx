'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { Briefcase, Calendar, CheckCircle2, Award } from 'lucide-react';

interface ExperienceSectionProps {
  currentTrack: RoleTrack;
}

export const ExperienceSection: React.FC<ExperienceSectionProps> = ({ currentTrack }) => {
  const isSwe = currentTrack === 'swe';

  return (
    <section id="experience" className="py-20 relative bg-slate-950/40 border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-bold text-sky-400 mb-2">
            Industry Exposure
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Virtual <span className={isSwe ? 'gradient-text-swe' : 'gradient-text-data'}>Experience</span> & Projects
          </p>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl mx-auto space-y-8">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="glass-card p-6 sm:p-8 rounded-2xl relative"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-6 border-b border-slate-800">
                <div className="flex items-start gap-4">
                  <div className="p-3.5 rounded-2xl bg-gradient-to-tr from-sky-600 to-indigo-600 text-white shadow-lg shadow-sky-500/20 shrink-0">
                    <Briefcase className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm font-semibold text-sky-400 mt-0.5">
                      {exp.company} <span className="text-slate-400 font-normal">({exp.platform})</span>
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-900 border border-slate-800 text-xs font-medium text-slate-300 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5 text-sky-400" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-xs uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-2">
                  <Award className="w-4 h-4 text-amber-400" />
                  <span>Key Deliverables & Technical Scope</span>
                </h4>
                <ul className="space-y-3 pl-1">
                  {exp.highlights.map((h, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-1" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
