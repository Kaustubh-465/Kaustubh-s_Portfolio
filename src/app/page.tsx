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
    <main className="min-h-screen relative text-slate-100 overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <SkillsSection />
      <ProductsSection />
      <OpenSourceSection />
      <ProjectsSection />
      <ExperienceSection />
      <ResumesSection />
      <ContactSection />
      <Footer />
    </main>
  );
}
