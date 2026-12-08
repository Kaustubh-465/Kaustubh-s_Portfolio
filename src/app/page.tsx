'use client';

import React from 'react';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProductsSection } from '../components/ProductsSection';
import { OpenSourceSection } from '../components/OpenSourceSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { ResumesSection } from '../components/ResumesSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';

export default function Home() {
  return (
    <main className="min-h-screen relative pip-grid-bg text-slate-100 overflow-x-hidden">
      {/* Subtle CRT Scanline Layer (Toggleable via Navbar CRT control) */}
      <div className="fixed inset-0 z-30 pip-scanlines" aria-hidden="true" />

      {/* Handheld HUD Top Navigation & Telemetry Bezel */}
      <Navbar />

      {/* Boot / Hero Diagnostics */}
      <HeroSection />

      {/* 01 // Operator Profile */}
      <AboutSection />

      {/* 02 // Technical Proficiencies */}
      <SkillsSection />

      {/* 03 // Digital Products & Commercial Store */}
      <ProductsSection />

      {/* 04 // Open Source Contributions */}
      <OpenSourceSection />

      {/* 05 // Featured Projects */}
      <ProjectsSection />

      {/* 06 // Virtual Experience */}
      <ExperienceSection />

      {/* 07 // Resumes */}
      <ResumesSection />

      {/* 08 // Contact Uplink */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </main>
  );
}
