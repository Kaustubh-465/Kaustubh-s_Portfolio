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
  { cmd: 'goto stat', label: '01. About & Bio', href: '#about' },
  { cmd: 'goto skills', label: '02. Skills Matrix', href: '#skills' },
  { cmd: 'goto store', label: '03. Products Store', href: '#products' },
  { cmd: 'goto oss', label: '04. Open Source', href: '#opensource' },
  { cmd: 'goto data', label: '05. Projects', href: '#projects' },
  { cmd: 'goto logs', label: '06. Experience', href: '#experience' },
  { cmd: 'goto docs', label: '07. Resumes', href: '#resumes' },
  { cmd: 'goto comms', label: '08. Contact', href: '#contact' },
];

export const CommandTerminal: React.FC<CommandTerminalProps> = ({ open, onClose }) => {
  const [input, setInput] = useState('');
  const [history, setHistory] = useState<string[]>([
    'KD-OS v2.6 // PIP-DECK TERMINAL INITIALIZED',
    'Type "help" for commands or select a module below.',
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
        'Commands: whoami, theme [green|amber|cyan], scanlines [on|off], goto [stat|skills|store|oss|data|logs|docs|comms], github, clear'
      );
    } else if (cmd === 'whoami') {
      next.push(`${personalInfo.name} (${personalInfo.brand}) — ${personalInfo.title}`);
    } else if (cmd === 'theme green') {
      setPhosphor('green');
      next.push('Phosphor profile switched to VAULT_GREEN.');
    } else if (cmd === 'theme amber') {
      setPhosphor('amber');
      next.push('Phosphor profile switched to MOJAVE_AMBER.');
    } else if (cmd === 'theme cyan') {
      setPhosphor('cyan');
      next.push('Phosphor profile switched to CRYO_CYAN.');
    } else if (cmd === 'scanlines off') {
      setScanlines(false);
      next.push('CRT scanline overlay disabled.');
    } else if (cmd === 'scanlines on') {
      setScanlines(true);
      next.push('CRT scanline overlay enabled.');
    } else if (cmd === 'scanlines') {
      setScanlines(!scanlines);
      next.push(`CRT scanlines ${!scanlines ? 'enabled' : 'disabled'}.`);
    } else if (cmd === 'github') {
      window.open(personalInfo.github, '_blank', 'noopener,noreferrer');
      next.push(`Opening ${personalInfo.github}...`);
    } else if (cmd === 'clear') {
      setHistory(['Terminal cleared.']);
      setInput('');
      return;
    } else {
      const route = quickRoutes.find(
        (r) => r.cmd === cmd || r.href === `#${cmd.replace('goto ', '')}`
      );
      if (route) {
        navigateTo(route.href);
        return;
      }
      next.push(`Unknown command "${raw}". Type "help" for valid commands.`);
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
              <div className="flex items-center gap-2 text-xs font-mono-tech pip-text-accent font-bold">
                <Terminal className="w-4 h-4" />
                <span>KD.dev // COMMAND_CONSOLE</span>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="text-slate-400 hover:text-white p-1"
                aria-label="Close terminal"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-4 space-y-4">
              {/* Output Log */}
              <div className="bg-black/60 border border-white/10 rounded-lg p-3 font-mono-tech text-xs space-y-1 max-h-36 overflow-y-auto">
                {history.map((line, i) => (
                  <div
                    key={i}
                    className={line.startsWith('>') ? 'pip-text-accent' : 'text-slate-300'}
                  >
                    {line}
                  </div>
                ))}
              </div>

              {/* Command Input */}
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
                  placeholder='Type "help", "goto store", "theme amber"...'
                  className="flex-1 bg-transparent text-sm font-mono-tech text-white focus:outline-none placeholder:text-slate-500"
                />
              </form>

              {/* Quick Jump Chips */}
              <div>
                <div className="text-[10px] font-mono-tech uppercase text-slate-400 mb-2">
                  QUICK_MODULE_JUMP
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {quickRoutes.map((route) => (
                    <button
                      key={route.href}
                      type="button"
                      onClick={() => navigateTo(route.href)}
                      className="flex items-center justify-between gap-1 px-2.5 py-2 rounded bg-black/50 hover:bg-black border border-white/10 hover:border-white/30 text-[11px] font-mono-tech text-slate-200 transition-colors"
                    >
                      <span className="truncate">{route.label}</span>
                      <ArrowRight className="w-3 h-3 pip-text-accent shrink-0" />
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
