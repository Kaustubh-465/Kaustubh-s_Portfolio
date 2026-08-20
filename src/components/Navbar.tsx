'use client';

import React, { useState, useEffect } from 'react';
import { RoleTrack } from '../types';
import { Menu, X, Terminal, BarChart3, FileText, Send } from 'lucide-react';

interface NavbarProps {
  currentTrack: RoleTrack;
  onTrackChange: (track: RoleTrack) => void;
}

export const Navbar: React.FC<NavbarProps> = ({ currentTrack, onTrackChange }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Projects', href: '#projects' },
    { name: 'Experience', href: '#experience' },
    { name: 'Resumes', href: '#resumes' },
    { name: 'Contact', href: '#contact' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-slate-950/80 backdrop-blur-md border-b border-slate-800/80 shadow-2xl py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand / Logo */}
        <a href="#" className="flex items-center gap-2 group">
          <div
            className={`w-9 h-9 rounded-lg flex items-center justify-center font-bold text-white transition-all duration-300 ${
              currentTrack === 'swe'
                ? 'bg-gradient-to-tr from-sky-500 to-indigo-600 shadow-lg shadow-sky-500/25 group-hover:scale-105'
                : 'bg-gradient-to-tr from-emerald-500 to-teal-600 shadow-lg shadow-emerald-500/25 group-hover:scale-105'
            }`}
          >
            KD
          </div>
          <span className="font-bold text-lg tracking-tight text-white group-hover:text-sky-400 transition-colors">
            Kaustubh<span className="text-sky-400">.dev</span>
          </span>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-slate-300 hover:text-white transition-colors duration-200"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Action Controls & Track Badge */}
        <div className="hidden md:flex items-center gap-3">
          <button
            onClick={() => onTrackChange(currentTrack === 'swe' ? 'data' : 'swe')}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              currentTrack === 'swe'
                ? 'bg-sky-950/60 border-sky-500/30 text-sky-300 hover:bg-sky-900/60'
                : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300 hover:bg-emerald-900/60'
            }`}
            title="Toggle between Software Engineering and Data Analyst persona"
          >
            {currentTrack === 'swe' ? <Terminal className="w-3.5 h-3.5" /> : <BarChart3 className="w-3.5 h-3.5" />}
            <span>{currentTrack === 'swe' ? 'SWE Mode' : 'Data Mode'}</span>
          </button>

          <a
            href="#resumes"
            className="flex items-center gap-1.5 text-xs font-semibold px-4 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-white border border-slate-700 transition-all shadow-sm"
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Resumes</span>
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <div className="md:hidden flex items-center gap-2">
          <button
            onClick={() => onTrackChange(currentTrack === 'swe' ? 'data' : 'swe')}
            className={`p-2 rounded-lg border text-xs ${
              currentTrack === 'swe'
                ? 'bg-sky-950/60 border-sky-500/30 text-sky-300'
                : 'bg-emerald-950/60 border-emerald-500/30 text-emerald-300'
            }`}
          >
            {currentTrack === 'swe' ? 'SWE' : 'Data'}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800/80 transition-colors"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-slate-950/95 border-b border-slate-800 px-4 pt-3 pb-6 space-y-3 backdrop-blur-xl">
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-slate-300 hover:text-white hover:bg-slate-900 px-3 py-2 rounded-md text-base font-medium transition-colors"
              >
                {link.name}
              </a>
            ))}
          </nav>
          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center justify-center gap-2 w-full py-2.5 rounded-lg bg-sky-600 hover:bg-sky-500 text-white font-medium text-sm transition-colors"
            >
              <Send className="w-4 h-4" />
              <span>Get In Touch</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
};
