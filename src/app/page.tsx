'use client';

import React, { useState } from 'react';
import { RoleTrack } from '../types';
import { Navbar } from '../components/Navbar';
import { HeroSection } from '../components/HeroSection';
import { TrackSwitcher } from '../components/TrackSwitcher';
import { AboutSection } from '../components/AboutSection';
import { SkillsSection } from '../components/SkillsSection';
import { ProjectsSection } from '../components/ProjectsSection';
import { ExperienceSection } from '../components/ExperienceSection';
import { ResumesSection } from '../components/ResumesSection';
import { ContactSection } from '../components/ContactSection';
import { Footer } from '../components/Footer';

export default function Home() {
  const [currentTrack, setCurrentTrack] = useState<RoleTrack>('swe');

  const handleTrackChange = (track: RoleTrack) => {
    setCurrentTrack(track);
  };

  return (
    <main className="min-h-screen relative bg-[#070a12] text-slate-100 overflow-x-hidden">
      {/* Sticky Header Navbar */}
      <Navbar currentTrack={currentTrack} onTrackChange={handleTrackChange} />

      {/* Hero Section */}
      <HeroSection currentTrack={currentTrack} onTrackChange={handleTrackChange} />

      {/* Central Role Persona Switcher Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6 mb-12 relative z-20">
        <TrackSwitcher currentTrack={currentTrack} onTrackChange={handleTrackChange} />
      </div>

      {/* About Section */}
      <AboutSection currentTrack={currentTrack} />

      {/* Skills Section */}
      <SkillsSection currentTrack={currentTrack} />

      {/* Projects Showcase */}
      <ProjectsSection currentTrack={currentTrack} />

      {/* Virtual Experience Section */}
      <ExperienceSection currentTrack={currentTrack} />

      {/* Dual Resumes Download & View Section */}
      <ResumesSection currentTrack={currentTrack} onTrackChange={handleTrackChange} />

      {/* Contact Section */}
      <ContactSection currentTrack={currentTrack} />

      {/* Footer */}
      <Footer currentTrack={currentTrack} />
    </main>
  );
}
