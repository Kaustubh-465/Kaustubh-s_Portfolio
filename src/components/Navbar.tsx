'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { usePipTheme } from '../context/ThemeContext';
import { PhosphorTheme } from '../types';

const navLinks = [
  { name: 'About', href: '#about', id: 'about' },
  { name: 'Skills', href: '#skills', id: 'skills' },
  { name: 'Products', href: '#products', id: 'products' },
  { name: 'Open Source', href: '#opensource', id: 'opensource' },
  { name: 'Projects', href: '#projects', id: 'projects' },
  { name: 'Resumes', href: '#resumes', id: 'resumes' },
  { name: 'Contact', href: '#contact', id: 'contact' },
];

export const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>('about');
  const { phosphor, setPhosphor } = usePipTheme();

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

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themeDots: { id: PhosphorTheme; label: string; color: string }[] = [
    { id: 'green', label: 'Green theme', color: 'bg-emerald-400' },
    { id: 'amber', label: 'Amber theme', color: 'bg-amber-400' },
    { id: 'cyan', label: 'Cyan theme', color: 'bg-cyan-400' },
  ];

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-200 border-b ${
        scrolled
          ? 'bg-black/85 backdrop-blur-md border-white/10 py-3'
          : 'bg-black/50 backdrop-blur-sm border-white/5 py-4'
      }`}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 shrink-0">
          <span className="w-8 h-8 rounded-md flex items-center justify-center font-mono-tech font-bold text-xs pip-btn-primary">
            KD
          </span>
          <span className="font-mono-tech font-bold text-base tracking-tight text-white">
            KD<span className="pip-text-accent">.dev</span>
          </span>
        </a>

        {/* Clean Desktop Navigation */}
        <nav className="hidden lg:flex items-center gap-1">
          {navLinks.map((link) => (
            <a
              key={link.id}
              href={link.href}
              className={`px-3 py-1.5 rounded-md text-xs font-medium transition-colors ${
                activeSection === link.id
                  ? 'pip-text-accent bg-white/5'
                  : 'text-slate-300 hover:text-white'
              }`}
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* Minimal Controls: 3 Theme Dots + Contact CTA */}
        <div className="hidden md:flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-1.5 px-2 py-1.5 rounded-full bg-white/5 border border-white/10">
            {themeDots.map((dot) => (
              <button
                key={dot.id}
                type="button"
                onClick={() => setPhosphor(dot.id)}
                title={dot.label}
                aria-label={dot.label}
                className={`w-3 h-3 rounded-full ${dot.color} transition-transform ${
                  phosphor === dot.id ? 'scale-125 ring-2 ring-white/70' : 'opacity-50 hover:opacity-90'
                }`}
              />
            ))}
          </div>

          <a
            href="#contact"
            className="px-3.5 py-1.5 rounded-md text-xs font-semibold pip-btn-primary transition-colors"
          >
            Hire / Contact
          </a>
        </div>

        {/* Mobile Menu Trigger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 rounded-md text-slate-300 hover:text-white bg-white/5 border border-white/10"
          aria-label="Toggle Menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-black/95 border-t border-white/10 px-4 py-4 space-y-3 backdrop-blur-xl">
          <nav className="grid grid-cols-2 gap-2">
            {navLinks.map((link) => (
              <a
                key={link.id}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className={`px-3 py-2 rounded-md text-xs font-medium ${
                  activeSection === link.id
                    ? 'pip-badge'
                    : 'bg-white/5 text-slate-300'
                }`}
              >
                {link.name}
              </a>
            ))}
          </nav>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-400">Accent Color</span>
            <div className="flex items-center gap-2">
              {themeDots.map((dot) => (
                <button
                  key={dot.id}
                  type="button"
                  onClick={() => setPhosphor(dot.id)}
                  aria-label={dot.label}
                  className={`w-4 h-4 rounded-full ${dot.color} ${
                    phosphor === dot.id ? 'ring-2 ring-white' : 'opacity-60'
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      )}
    </header>
  );
};
