'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { experienceData } from '../data/portfolioData';
import { Briefcase, Calendar, CheckCircle2, Award } from 'lucide-react';

export const ExperienceSection: React.FC = () => {
  return (
    <section id="experience" className="py-20 relative bg-black/25 border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
            <span>MODULE 06 // MISSION &amp; FIELD LOGS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Virtual <span className="gradient-text">Experience</span>
          </h2>
        </div>

        {/* Experience Timeline */}
        <div className="max-w-4xl space-y-6">
          {experienceData.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="hud-panel hud-panel-hover hud-corners p-6 sm:p-8 rounded-xl"
            >
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-5 border-b border-white/10">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg pip-btn-primary shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-white">{exp.role}</h3>
                    <p className="text-sm font-mono-tech font-semibold pip-text-accent mt-0.5">
                      {exp.company}{' '}
                      {exp.platform && (
                        <span className="text-slate-400 font-normal">({exp.platform})</span>
                      )}
                    </p>
                  </div>
                </div>

                <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded bg-black/60 border border-white/15 text-xs font-mono-tech text-slate-300 self-start sm:self-center">
                  <Calendar className="w-3.5 h-3.5 pip-text-accent" />
                  <span>{exp.period}</span>
                </div>
              </div>

              <div className="space-y-3">
                <h4 className="text-[11px] font-mono-tech uppercase tracking-wider font-semibold text-slate-400 flex items-center gap-2">
                  <Award className="w-4 h-4 pip-text-accent" />
                  <span>KEY_DELIVERABLES_&_SCOPE</span>
                </h4>
                <ul className="space-y-2.5 pl-1">
                  {exp.highlights.map((h, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-3 text-sm text-slate-300 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 pip-text-accent shrink-0 mt-1" />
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
