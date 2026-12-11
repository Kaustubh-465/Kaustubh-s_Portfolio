'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { resumeFiles } from '../data/portfolioData';
import { Download, Eye } from 'lucide-react';

export const ResumesSection: React.FC = () => {
  return (
    <section id="resumes" className="py-16 border-t border-white/10">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="mb-8">
          <p className="text-xs font-mono-tech pip-text-accent mb-1">07 · Resumes</p>
          <h2 className="text-2xl sm:text-3xl font-bold text-white">Download CV</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
          {resumeFiles.map((resume) => (
            <motion.div
              key={resume.track}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.35 }}
              className="hud-panel hud-panel-hover p-6 rounded-xl flex flex-col justify-between gap-5"
            >
              <div className="space-y-2.5">
                <span className="inline-block text-[11px] font-medium px-2.5 py-0.5 rounded pip-badge">
                  {resume.badge}
                </span>
                <h3 className="text-base font-bold text-white">{resume.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{resume.summary}</p>
              </div>

              <div className="flex items-center gap-2.5 pt-3 border-t border-white/10">
                <a
                  href={resume.downloadUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg bg-white/5 hover:bg-white/10 text-white font-medium text-xs border border-white/10 transition-colors"
                >
                  <Eye className="w-3.5 h-3.5 pip-text-accent" />
                  <span>Preview</span>
                </a>

                <a
                  href={resume.downloadUrl}
                  download={resume.filename}
                  className="flex-1 inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg font-semibold text-xs pip-btn-primary transition-colors"
                >
                  <Download className="w-3.5 h-3.5" />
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
