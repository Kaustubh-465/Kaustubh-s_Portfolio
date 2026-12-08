'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Terminal, Monitor } from 'lucide-react';
import { usePipTheme } from '../context/ThemeContext';
import { PhosphorTheme } from '../types';
import { CommandTerminal } from './CommandTerminal';

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Products', href: '#products', id: 'products' },
  { name: 'Open Source', href: '#opensource', id: 'opensource' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Experience', href: '#experience', id: 'experience' },
  { name: 'Resumes', href: '#resumes', id: 'resumes' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const [terminalOpen, setTerminalOpen] = useState(false);
  const { phosphor, setPhosphor, scanlines, setScanlines } = usePipTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const scrollPos = window.scrollY + 140;
      for (let i = navLinks.length - 1; i >= 0; i--) {
        const el = document.getElementById(navLinks[i].id);
        if (el && el.offsetTop <= scrollPos) {
          setActiveSection(navLinks[i].id);
          break;
        }
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setTerminalOpen((prev) => !prev);
      }
    };

    window.addEventListener('scroll', handleScroll);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const phosphorOptions: { id: PhosphorTheme; label: string; dotClass: string }[] = [
    { id: 'green', label: 'Green', dotClass: 'bg-emerald-400' },
    { id: 'amber', label: 'Amber', dotClass: 'bg-amber-400' },
    { id: 'cyan', label: 'Cyan', dotClass: 'bg-cyan-400' },
  ];

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 border-b ${
          scrolled
            ? 'bg-black/85 backdrop-blur-md border-white/15 shadow-2xl py-2.5'
            : 'bg-black/60 backdrop-blur-sm border-white/10 py-3.5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-3">
          {/* Brand / Logo: KD.dev */}
          <a href="#" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 rounded-lg flex items-center justify-center font-mono-tech font-extrabold text-sm pip-btn-primary transition-transform group-hover:scale-105">
              KD
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-mono-tech font-bold text-base sm:text-lg tracking-tight text-white group-hover:pip-text-accent transition-colors">
                  KD<span className="pip-text-accent">.dev</span>
                </span>
                <span className="w-2 h-2 rounded-full bg-current pip-text-accent animate-pulse" />
              </div>
              <span className="text-[10px] text-slate-400 hidden sm:block leading-none">
                Kaustubh Divekar
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden xl:flex items-center gap-1 bg-black/60 border border-white/10 rounded-lg p-1">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <a
                  key={link.id}
                  href={link.href}
                  className={`px-3 py-1.5 rounded text-xs font-medium transition-all ${
                    isActive
                      ? 'pip-badge shadow-sm'
                      : 'text-slate-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {link.name}
                </a>
              );
            })}
          </nav>

          {/* Compact Desktop Nav (lg to xl) */}
          <nav className="hidden lg:flex xl:hidden items-center gap-1 bg-black/60 border border-white/10 rounded-lg p-1">
            {navLinks.slice(0, 6).map((link) => (
              <a
                key={link.id}
                href={link.href}
                className={`px-2.5 py-1 rounded text-xs font-medium transition-all ${
                  activeSection === link.id
                    ? 'pip-badge'
                    : 'text-slate-300 hover:text-white'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Display Controls: Screen Color, Scanlines, Quick Menu */}
          <div className="hidden md:flex items-center gap-2 shrink-0">
            <div
              className="flex items-center gap-1 bg-black/70 border border-white/10 rounded-lg p-1"
              title="Switch display color"
            >
              {phosphorOptions.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPhosphor(opt.id)}
                  className={`px-2 py-1 rounded text-[11px] font-medium flex items-center gap-1.5 transition-all ${
                    phosphor === opt.id
                      ? 'bg-white/15 text-white border border-white/20'
                      : 'text-slate-400 hover:text-white'
                  }`}
                  aria-label={`${opt.label} display theme`}
                >
                  <span className={`w-2 h-2 rounded-full ${opt.dotClass}`} />
                  <span className="hidden 2xl:inline">{opt.label}</span>
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setScanlines(!scanlines)}
              className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-medium flex items-center gap-1.5 transition-all ${
                scanlines
                  ? 'pip-badge'
                  : 'bg-black/60 border-white/10 text-slate-400 hover:text-white'
              }`}
              title="Toggle retro scanlines"
            >
              <Monitor className="w-3.5 h-3.5" />
              <span>Scanlines</span>
            </button>

            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1.5 pip-btn-primary transition-all"
              title="Quick Jump & Terminal (Ctrl+K)"
            >
              <Terminal className="w-3.5 h-3.5" />
              <span>Quick Jump</span>
            </button>
          </div>

          {/* Mobile Controls */}
          <div className="md:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={() => setTerminalOpen(true)}
              className="p-2 rounded-lg pip-badge"
              aria-label="Open Quick Jump"
            >
              <Terminal className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-slate-300 hover:text-white bg-black/60 border border-white/10"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black/95 border-t border-white/10 px-4 pt-3 pb-5 space-y-4 backdrop-blur-xl mt-2">
            <nav className="grid grid-cols-2 gap-2">
              {navLinks.map((link) => (
                <a
                  key={link.id}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className={`px-3 py-2 rounded-lg text-xs font-medium border transition-colors ${
                    activeSection === link.id
                      ? 'pip-badge'
                      : 'bg-black/60 border-white/10 text-slate-300'
                  }`}
                >
                  {link.name}
                </a>
              ))}
            </nav>

            <div className="pt-3 border-t border-white/10 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1">
                {phosphorOptions.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setPhosphor(opt.id)}
                    className={`px-2.5 py-1.5 rounded text-[11px] font-medium border flex items-center gap-1.5 ${
                      phosphor === opt.id
                        ? 'pip-badge'
                        : 'bg-black/60 border-white/10 text-slate-400'
                    }`}
                  >
                    <span className={`w-2 h-2 rounded-full ${opt.dotClass}`} />
                    <span>{opt.label}</span>
                  </button>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setScanlines(!scanlines)}
                className={`px-3 py-1.5 rounded text-[11px] font-medium border flex items-center gap-1.5 ${
                  scanlines ? 'pip-badge' : 'bg-black/60 border-white/10 text-slate-400'
                }`}
              >
                <Monitor className="w-3 h-3" />
                <span>Scanlines: {scanlines ? 'On' : 'Off'}</span>
              </button>
            </div>
          </div>
        )}
      </header>

      <CommandTerminal open={terminalOpen} onClose={() => setTerminalOpen(false)} />
    </>
  );
};
