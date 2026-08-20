'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { personalInfo } from '../data/portfolioData';
import { RoleTrack } from '../types';
import { Download, Mail, Github, Linkedin, MapPin, GraduationCap, ArrowRight, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  currentTrack: RoleTrack;
  onTrackChange: (track: RoleTrack) => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ currentTrack, onTrackChange }) => {
  const isSwe = currentTrack === 'swe';

  return (
    <section className="relative min-h-[90vh] pt-28 pb-16 flex items-center justify-center overflow-hidden">
      {/* Background Glowing Orbs */}
      <div
        className={`absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] rounded-full blur-[140px] pointer-events-none transition-all duration-700 ${
          isSwe ? 'bg-sky-600/20' : 'bg-emerald-600/20'
        }`}
      />
      <div
        className={`absolute bottom-10 right-10 w-[300px] h-[300px] rounded-full blur-[120px] pointer-events-none transition-all duration-700 ${
          isSwe ? 'bg-indigo-600/15' : 'bg-teal-600/15'
        }`}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Status Badges */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 mb-6"
        >
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 backdrop-blur-md">
            <MapPin className="w-3.5 h-3.5 text-rose-400" />
            <span>{personalInfo.location}</span>
          </span>

          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-900/80 border border-slate-800 text-xs font-medium text-slate-300 backdrop-blur-md">
            <GraduationCap className="w-3.5 h-3.5 text-amber-400" />
            <span>B.Tech CSE (2023 - 2027)</span>
          </span>

          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full border text-xs font-semibold backdrop-blur-md transition-all ${
              isSwe
                ? 'bg-sky-950/60 border-sky-500/30 text-sky-300'
                : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isSwe ? 'Software Engineer & AI Track' : 'Data Analyst Track'}</span>
          </span>
        </motion.div>

        {/* Name Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-white mb-4"
        >
          Hi, I&apos;m{' '}
          <span
            className={`transition-all duration-500 ${
              isSwe ? 'gradient-text-swe' : 'gradient-text-data'
            }`}
          >
            {personalInfo.name}
          </span>
        </motion.h1>

        {/* Role Title */}
        <motion.p
          key={currentTrack}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
          className="text-xl sm:text-2xl md:text-3xl font-semibold text-slate-200 mb-6 max-w-3xl mx-auto"
        >
          {personalInfo.title[currentTrack]}
        </motion.p>

        {/* Summary Description */}
        <motion.p
          key={`summary-${currentTrack}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-base sm:text-lg text-slate-400 max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          {personalInfo.subTitle[currentTrack]}
        </motion.p>

        {/* Call to Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex flex-wrap items-center justify-center gap-4 mb-10"
        >
          <a
            href="#projects"
            className={`inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-white shadow-xl transition-all hover:scale-105 ${
              isSwe
                ? 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-sky-500/25 hover:shadow-sky-500/40'
                : 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-emerald-500/25 hover:shadow-emerald-500/40'
            }`}
          >
            <span>Explore Projects</span>
            <ArrowRight className="w-4 h-4" />
          </a>

          <a
            href="#resumes"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-slate-200 bg-slate-900/90 border border-slate-800 hover:bg-slate-800 hover:text-white transition-all shadow-lg hover:scale-105"
          >
            <Download className="w-4 h-4 text-sky-400" />
            <span>Download Resumes</span>
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full font-semibold text-sm text-slate-300 bg-slate-950/60 border border-slate-800 hover:border-slate-700 hover:text-white transition-all"
          >
            <Mail className="w-4 h-4" />
            <span>Contact Me</span>
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex items-center justify-center gap-5"
        >
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-500/50 hover:bg-slate-800 transition-all"
            aria-label="GitHub Profile"
          >
            <Github className="w-5 h-5" />
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-500/50 hover:bg-slate-800 transition-all"
            aria-label="LinkedIn Profile"
          >
            <Linkedin className="w-5 h-5" />
          </a>

          <a
            href={`mailto:${personalInfo.email}`}
            className="p-3 rounded-full bg-slate-900/80 border border-slate-800 text-slate-400 hover:text-white hover:border-sky-500/50 hover:bg-slate-800 transition-all"
            aria-label="Send Email"
          >
            <Mail className="w-5 h-5" />
          </a>
        </motion.div>
      </div>
    </section>
  );
};
