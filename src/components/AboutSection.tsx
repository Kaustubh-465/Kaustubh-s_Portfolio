'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { GraduationCap, BookOpen, UserCheck, ShieldCheck } from 'lucide-react';

export const AboutSection: React.FC = () => {
  const edu = personalInfo.education[0];

  return (
    <section id="about" className="py-20 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
            <span>MODULE 01 // PERSONNEL DOSSIER</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Operator <span className="gradient-text">Profile</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-stretch">
          {/* Left Column: Role Overview & Summary */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 hud-panel hud-corners p-6 sm:p-8 rounded-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="p-3 rounded-lg bg-black/60 border border-white/10 pip-text-accent">
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">{personalInfo.title}</h3>
                  <p className="text-xs font-mono-tech text-slate-400">
                    B.Tech Computer Science &amp; Engineering // {personalInfo.brand}
                  </p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-sm sm:text-base mb-6">
                {personalInfo.summary}
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 grid grid-cols-2 sm:grid-cols-3 gap-3.5">
              <div className="bg-black/50 p-4 rounded-lg border border-white/10">
                <p className="text-[10px] font-mono-tech text-slate-400 uppercase">CORE_FOCUS</p>
                <p className="text-sm font-bold text-white mt-1">Analytics &amp; Systems</p>
              </div>

              <div className="bg-black/50 p-4 rounded-lg border border-white/10">
                <p className="text-[10px] font-mono-tech text-slate-400 uppercase">B.TECH_CGPA</p>
                <p className="text-sm font-mono-tech font-bold pip-text-accent mt-1">
                  7.34 / 10.0
                </p>
              </div>

              <div className="bg-black/50 p-4 rounded-lg border border-white/10 col-span-2 sm:col-span-1">
                <p className="text-[10px] font-mono-tech text-slate-400 uppercase">BASE_NODE</p>
                <p className="text-sm font-bold text-white mt-1">Kolhapur, MH</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education & Academic Credentials */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 hud-panel hud-corners p-6 sm:p-8 rounded-xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6 pb-4 border-b border-white/10">
                <div className="p-3 rounded-lg bg-black/60 border border-white/10 pip-text-accent">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Academic Specs</h3>
                  <p className="text-xs font-mono-tech text-slate-400">
                    UNIVERSITY_&_BOARD_RECORDS
                  </p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-black/50 p-4 rounded-lg border border-white/10">
                  <div className="flex justify-between items-start gap-2 mb-1.5">
                    <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                    <span className="text-[11px] font-mono-tech px-2 py-0.5 rounded pip-badge shrink-0">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">{edu.institution}</p>

                  <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-white/10 text-xs font-mono-tech">
                    {edu.grades?.map((g) => (
                      <div key={g.label} className="flex items-center gap-1.5">
                        <span className="text-slate-400">{g.label}:</span>
                        <span className="font-bold pip-text-accent">{g.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3 text-[11px] font-mono-tech font-semibold uppercase tracking-wider text-slate-400">
                  <BookOpen className="w-3.5 h-3.5 pip-text-accent" />
                  <span>CORE_COURSEWORK</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework?.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 rounded bg-black/50 text-xs font-mono-tech text-slate-300 border border-white/10"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-white/10 flex items-center gap-2 text-xs font-mono-tech text-slate-300">
              <ShieldCheck className="w-4 h-4 pip-text-accent shrink-0" />
              <span>AVAILABLE FOR DATA ANALYST, SWE &amp; PRODUCT BUILDS</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
