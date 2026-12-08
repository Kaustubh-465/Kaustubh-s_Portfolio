'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Terminal, X, ArrowRight } from 'lucide-react';
import { usePipTheme } from '../context/ThemeContext';
import { personalInfo } from '../data/portfolioData';

interface CommandTerminalProps {
  open: boolean;
  onClose: () => void;
}

const quickRoutes = [
  { cmd: 'about', label: 'About Me', href: '#about' },
  { cmd: 'skills', label: 'Skills', href: '#skills' },
  { cmd: 'products', label: 'Products', href: '#products' },
  { cmd: 'opensource', label: 'Open Source', href: '#opensource' },
  { cmd: 'projects', label: 'Projects', href: '#projects' },
  { cmd: 'experience', label: 'Experience', href: '#experience' },
  { cmd: 'resumes', label: 'Resumes', href: '#resumes' },
  { cmd: 'contact', label: 'Contact Me', href: '#contact' },
];

export const CommandTerminal: React.FC<CommandTerminalProps> = ({ open, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    'Welcome to KD.dev Quick Jump!',
    'Click any section below to scroll there, or type a command (try "help").',
  ]);
  const { setPhosphor, scanlines, setScanlines } = usePipTheme();

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const navigateTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
      onClose();
    }
  };

  const runCommand = (raw: string) => {
    const cmd = raw.trim().toLowerCase();
    if (!cmd) return;

    const next = [...history, `> ${raw}`];

    if (cmd === 'help') {
      next.push(
        'Available commands: about, skills, products, opensource, projects, experience, resumes, contact, theme green/amber/cyan, scanlines on/off, github, clear'
      );
    } else if (cmd === 'whoami') {
      next.push(`${personalInfo.name} (${personalInfo.brand}) — ${personalInfo.title}`);
    } else if (cmd === 'theme green') {
      setPhosphor('green');
      next.push('Switched display color to Green.');
    } else if (cmd === 'theme amber') {
      setPhosphor('amber');
      next.push('Switched display color to Amber.');
    } else if (cmd === 'theme cyan') {
      setPhosphor('cyan');
      next.push('Switched display color to Cyan.');
    } else if (cmd === 'scanlines off') {
      setScanlines(false);
      next.push('Retro scanlines turned off.');
    } else if (cmd === 'scanlines on') {
      setScanlines(true);
      next.push('Retro scanlines turned on.');
    } else if (cmd === 'scanlines') {
      setScanlines(!scanlines);
      next.push(`Retro scanlines ${!scanlines ? 'turned on' : 'turned off'}.`);
    } else if (cmd === 'github') {
      window.open(personalInfo.github, '_blank', 'noopener,noreferrer');
      next.push(`Opening ${personalInfo.github}...`);
    } else if (cmd === 'clear') {
      setHistory(['Cleared. Click any section below or type a command.']);
      setInput('');
      return;
    } else {
      const normalized = cmd.replace('goto ', '');
      const route = quickRoutes.find((r) => r.cmd === normalized);
      if (route) {
        navigateTo(route.href);
        return;
      }
      next.push(`Unknown command "${raw}". Type "help" or click a section below.`);
    }

    setHistory(next.slice(-8));
    setInput('');
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-start justify-center pt-20 px-4 bg-black/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.97 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl hud-panel hud-corners rounded-xl overflow-hidden border border-white/20"
          >
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-black/50">
              <div className="flex items-center gap-2 text-xs font-semibold pip-text-accent">
                <Terminal className="w-4 h-4" />
                <span>Quick Jump &amp; Terminal</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-white p-1"
                aria-label="Close"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Quick Jump Buttons First for Immediate Clarity */}
              <div>
                <div className="text-xs font-medium text-slate-300 mb-2">Jump to a Section</div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quickRoutes.map((route) => (
                    <button
                      key={route.href}
                      type="button"
                      onClick={() => navigateTo(route.href)}
                      className="flex items-center justify-between gap-1 px-3 py-2 rounded bg-black/50 hover:bg-black border border-white/10 hover:border-white/30 text-xs text-slate-200 transition-colors"
                    >
                      <span className="truncate">{route.label}</span>
                      <ArrowRight className="w-3 h-3 pip-text-accent shrink-0" />
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Terminal Input */}
              <div className="pt-3 border-t border-white/10 space-y-2.5">
                <div className="bg-black/60 border border-white/10 rounded-lg p-3 font-mono-tech text-xs space-y-1 max-h-28 overflow-y-auto">
                  {history.map((line, i) => (
                    <div
                      key={i}
                      className={line.startsWith('>') ? 'pip-text-accent' : 'text-slate-300'}
                    >
                      {line}
                    </div>
                  ))}
                </div>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    runCommand(input);
                  }}
                  className="flex items-center gap-2 bg-black/70 border border-white/15 rounded-lg px-3 py-2"
                >
                  <span className="font-mono-tech text-sm pip-text-accent font-bold">&gt;</span>
                  <input
                    type="text"
                    autoFocus
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder='Optional command: "help", "products", "theme amber"...'
                    className="flex-1 bg-transparent text-xs sm:text-sm font-mono-tech text-white focus:outline-none placeholder:text-slate-500"
                  />
                </form>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
