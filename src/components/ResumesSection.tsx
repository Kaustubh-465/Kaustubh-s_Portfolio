'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { resumeFiles } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { FileText, Download, ExternalLink, Terminal, BarChart3, CheckCircle, Eye } from 'lucide-react';

interface ResumesSectionProps {
  currentTrack: RoleTrack;
  onTrackChange: (track: RoleTrack) => void;
}

export const ResumesSection: React.FC<ResumesSectionProps> = ({ currentTrack, onTrackChange }) => {
  const isSwe = currentTrack === 'swe';

  return (
    <section id="resumes" className="py-20 relative border-t border-slate-800/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-xs uppercase tracking-widest font-bold text-sky-400 mb-2">
            Curriculum Vitae Hub
          </h2>
          <p className="text-3xl sm:text-4xl font-extrabold text-white">
            Dual <span className={isSwe ? 'gradient-text-swe' : 'gradient-text-data'}>Resumes</span>
          </p>
          <p className="text-sm text-slate-400 mt-3">
            Download or view tailored versions of my resume formatted specifically for Software Engineering & Data Analyst roles.
          </p>
        </div>

        {/* Dual Resume Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {resumeFiles.map((resume) => {
            const isCurrentActive = currentTrack === resume.track;

            return (
              <motion.div
                key={resume.track}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5 }}
                className={`glass-card p-6 sm:p-8 rounded-2xl flex flex-col justify-between relative transition-all duration-300 ${
                  isCurrentActive ? 'border-sky-500/50 shadow-2xl ring-1 ring-sky-500/30' : 'border-slate-800'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3 mb-6">
                    <div
                      className={`p-3.5 rounded-2xl ${
                        resume.track === 'swe'
                          ? 'bg-sky-500/10 text-sky-400 border border-sky-500/20'
                          : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                      }`}
                    >
                      {resume.track === 'swe' ? (
                        <Terminal className="w-6 h-6" />
                      ) : (
                        <BarChart3 className="w-6 h-6" />
                      )}
                    </div>

                    {isCurrentActive && (
                      <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-sky-950 text-sky-300 border border-sky-800 text-xs font-semibold">
                        <CheckCircle className="w-3.5 h-3.5 text-sky-400" />
                        <span>Active View Mode</span>
                      </span>
                    )}
                  </div>

                  <h3 className="text-2xl font-bold text-white mb-2">{resume.title}</h3>
                  <p className="text-xs text-slate-300 mb-6 leading-relaxed">
                    {resume.summary}
                  </p>

                  <div className="bg-slate-900/90 p-4 rounded-xl border border-slate-800 mb-6 text-xs space-y-2">
                    <div className="flex justify-between text-slate-400">
                      <span>Format:</span>
                      <span className="font-semibold text-slate-200">PDF / Web HTML</span>
                    </div>
                    <div className="flex justify-between text-slate-400">
                      <span>Target Role:</span>
                      <span className="font-semibold text-slate-200">
                        {resume.track === 'swe' ? 'Software Engineering & AI' : 'Data Analytics'}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-center gap-3">
                    <a
                      href={`/resumes/Kaustubh_Divekar_${resume.track === 'swe' ? 'Software_Engineer' : 'Data_Analyst'}_Resume.html`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-colors shadow-sm"
                    >
                      <Eye className="w-4 h-4 text-sky-400" />
                      <span>Preview Resume</span>
                    </a>

                    <a
                      href={`/resumes/Kaustubh_Divekar_${resume.track === 'swe' ? 'Software_Engineer' : 'Data_Analyst'}_Resume.html`}
                      download={`Kaustubh_Divekar_${resume.track === 'swe' ? 'Software_Engineer' : 'Data_Analyst'}_Resume.html`}
                      className={`flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl text-white font-semibold text-xs transition-all shadow-md ${
                        resume.track === 'swe'
                          ? 'bg-gradient-to-r from-sky-600 to-indigo-600 hover:from-sky-500 hover:to-indigo-500 shadow-sky-500/20'
                          : 'bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 shadow-emerald-500/20'
                      }`}
                    >
                      <Download className="w-4 h-4" />
                      <span>Download Resume</span>
                    </a>
                  </div>

                  {!isCurrentActive && (
                    <button
                      onClick={() => onTrackChange(resume.track)}
                      className="w-full text-center text-xs text-slate-400 hover:text-slate-200 py-1 transition-colors underline underline-offset-4"
                    >
                      Switch portfolio view to match this resume
                    </button>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
