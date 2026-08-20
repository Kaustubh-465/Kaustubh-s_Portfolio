'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { RoleTrack } from '../types';
import { Terminal, BarChart3 } from 'lucide-react';

interface TrackSwitcherProps {
  currentTrack: RoleTrack;
  onTrackChange: (track: RoleTrack) => void;
}

export const TrackSwitcher: React.FC<TrackSwitcherProps> = ({ currentTrack, onTrackChange }) => {
  return (
    <div className="flex flex-col items-center justify-center my-6">
      <p className="text-xs uppercase tracking-widest text-slate-400 font-semibold mb-3">
        Tailor Portfolio View
      </p>
      
      <div className="relative flex items-center p-1.5 rounded-full bg-slate-900/90 border border-slate-800 backdrop-blur-md shadow-xl max-w-md w-full">
        {/* Active Pill Background */}
        <motion.div
          className={`absolute top-1.5 bottom-1.5 rounded-full ${
            currentTrack === 'swe' 
              ? 'bg-gradient-to-r from-sky-600 to-indigo-600 shadow-lg shadow-sky-500/20' 
              : 'bg-gradient-to-r from-emerald-600 to-teal-600 shadow-lg shadow-emerald-500/20'
          }`}
          initial={false}
          animate={{
            left: currentTrack === 'swe' ? '0.375rem' : '50%',
            width: 'calc(50% - 0.375rem)',
          }}
          transition={{ type: 'spring', stiffness: 400, damping: 30 }}
        />

        {/* Software Engineering Track Option */}
        <button
          onClick={() => onTrackChange('swe')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
            currentTrack === 'swe' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Terminal className="w-4 h-4" />
          <span>Software & AI</span>
        </button>

        {/* Data Analyst Track Option */}
        <button
          onClick={() => onTrackChange('data')}
          className={`relative z-10 flex-1 flex items-center justify-center gap-2 py-2.5 px-4 rounded-full text-xs sm:text-sm font-semibold transition-colors duration-200 ${
            currentTrack === 'data' ? 'text-white' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <BarChart3 className="w-4 h-4" />
          <span>Data Analyst</span>
        </button>
      </div>
    </div>
  );
};
