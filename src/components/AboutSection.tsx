'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { GraduationCap, Award, BookOpen, UserCheck, ShieldCheck } from 'lucide-react';

interface AboutSectionProps {
  currentTrack: RoleTrack;
}

export const AboutSection: React.FC<AboutSectionProps> = ({ currentTrack }) => {
  const isSwe = currentTrack === 'swe';
  const edu = personalInfo.education[0];

  return (
    <section id="about" className="py-20 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-bold text-sky-400 mb-2">
            Background & Foundation
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            About <span className={isSwe ? 'gradient-text-swe' : 'gradient-text-data'}>Kaustubh</span>
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Role Overview & Summary */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div
                  className={`p-3 rounded-xl ${
                    isSwe ? 'bg-sky-500/10 text-sky-400' : 'bg-emerald-500/10 text-emerald-400'
                  }`}
                >
                  <UserCheck className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {isSwe ? 'Software Engineer Persona' : 'Data Analyst Persona'}
                  </h3>
                  <p className="text-xs text-slate-400">Final-Year Computer Science & Engineering Student</p>
                </div>
              </div>

              <p className="text-slate-300 leading-relaxed text-base mb-6">
                {personalInfo.summary[currentTrack]}
              </p>
            </div>

            <div className="pt-6 border-t border-slate-800/80 grid grid-cols-2 sm:grid-cols-3 gap-4">
              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 font-medium">Core Focus</p>
                <p className="text-sm font-bold text-white mt-1">
                  {isSwe ? 'AI & Systems' : 'Analytics & EDA'}
                </p>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800">
                <p className="text-xs text-slate-400 font-medium">B.Tech CGPA</p>
                <p className="text-sm font-bold text-emerald-400 mt-1">7.34 / 10.0</p>
              </div>

              <div className="bg-slate-900/60 p-4 rounded-xl border border-slate-800 col-span-2 sm:col-span-1">
                <p className="text-xs text-slate-400 font-medium">Location</p>
                <p className="text-sm font-bold text-white mt-1">Kolhapur, MH</p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Education & Academic Credentials */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-5 glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400">
                  <GraduationCap className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">Academic Qualifications</h3>
                  <p className="text-xs text-slate-400">University & Board Records</p>
                </div>
              </div>

              <div className="space-y-4 mb-6">
                <div className="bg-slate-900/80 p-4 rounded-xl border border-slate-800">
                  <div className="flex justify-between items-start mb-1">
                    <h4 className="text-sm font-bold text-white">{edu.degree}</h4>
                    <span className="text-xs px-2 py-0.5 rounded bg-sky-950 text-sky-300 font-semibold border border-sky-800">
                      {edu.year}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 font-medium">{edu.institution}</p>
                  
                  <div className="flex flex-wrap gap-3 mt-3 pt-3 border-t border-slate-800/60 text-xs">
                    {edu.grades?.map((g) => (
                      <div key={g.label} className="flex items-center gap-1.5">
                        <span className="text-slate-400">{g.label}:</span>
                        <span className="font-semibold text-sky-400">{g.value}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Coursework */}
              <div>
                <div className="flex items-center gap-2 mb-3 text-xs font-semibold uppercase tracking-wider text-slate-400">
                  <BookOpen className="w-4 h-4 text-sky-400" />
                  <span>Key Coursework</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {edu.coursework?.map((course) => (
                    <span
                      key={course}
                      className="px-3 py-1 rounded-lg bg-slate-900 text-xs text-slate-300 border border-slate-800"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/80 flex items-center gap-2 text-xs text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span>Full-time Availability for Software Engineer & Data Analyst Roles</span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
