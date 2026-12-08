'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { resumeFiles } from '../data/portfolioData';
import { Download, Terminal, BarChart3, Eye } from 'lucide-react';

export const ResumesSection: React.FC = () => {
  return (
    <section id="resumes" className="py-20 relative border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded text-[11px] font-mono-tech uppercase tracking-widest pip-badge mb-3">
            <span>MODULE 07 // DOSSIERS &amp; CREDENTIALS</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Technical <span className="gradient-text">Resumes</span>
          </h2>
          <p className="text-sm text-slate-400 mt-2 max-w-2xl">
            Download or preview role-tailored dossiers formatted for Software Engineering &amp; AI Systems or Data Analytics positions.
          </p>
        </div>

        {/* Dual Resume Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7 max-w-5xl">
          {resumeFiles.map((resume) => (
            <motion.div
              key={resume.track}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4 }}
              className="hud-panel hud-panel-hover hud-corners p-6 sm:p-8 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-white/10">
                  <div className="p-3 rounded-lg bg-black/60 border border-white/15 pip-text-accent">
                    {resume.track === 'swe' ? (
                      <Terminal className="w-6 h-6" />
                    ) : (
                      <BarChart3 className="w-6 h-6" />
                    )}
                  </div>
                  <span className="text-[10px] font-mono-tech uppercase px-2.5 py-1 rounded pip-badge">
                    {resume.track === 'swe' ? 'TRACK: SWE_AI' : 'TRACK: DATA_BI'}
                  </span>
                </div>

                <h3 className="text-xl font-bold text-white mb-2">{resume.title}</h3>
                <p className="text-xs text-slate-300 mb-6 leading-relaxed">{resume.summary}</p>

                <div className="bg-black/50 p-4 rounded-lg border border-white/10 mb-6 text-xs font-mono-tech space-y-2">
                  <div className="flex justify-between text-slate-400">
                    <span>FORMAT:</span>
                    <span className="font-semibold text-slate-200">Web HTML / Print PDF</span>
                  </div>
                  <div className="flex justify-between text-slate-400">
                    <span>TARGET_ROLE:</span>
                    <span className="font-semibold pip-text-accent">
                      {resume.track === 'swe' ? 'Software Engineering & AI' : 'Data Analytics'}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 pt-2">
                <a
                  href={resume.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg bg-black/60 hover:bg-black text-white font-mono-tech font-semibold text-xs border border-white/15 hover:border-white/35 transition-colors"
                >
                  <Eye className="w-4 h-4 pip-text-accent" />
                  <span>Preview</span>
                </a>

                <a
                  href={resume.downloadUrl}
                  download={resume.filename}
                  className="flex-1 inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-lg font-mono-tech font-bold text-xs uppercase pip-btn-primary transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
