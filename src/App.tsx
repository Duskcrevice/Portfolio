/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { portfolioData } from './data/portfolioData';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { SelectedWork } from './components/SelectedWork';
import { About } from './components/About';
import { SkillsToolkit } from './components/SkillsToolkit';
import { ExperienceJourney } from './components/ExperienceJourney';
import { Achievements } from './components/Achievements';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-[#08090d] text-[#e4e6eb] font-sans selection:bg-[#e4e6eb] selection:text-[#08090d]">
      {/* Top Fixed Navigation (3-Zone Contract) */}
      <Navbar personal={portfolioData.personal} />

      {/* Main Content Flow */}
      <main id="main-content">
        {/* 1. Hero Section */}
        <Hero personal={portfolioData.personal} />

        {/* 2. Selected Work (Large Visual Project Cards) */}
        <SelectedWork projects={portfolioData.projects} />

        {/* 3. About & Philosophy (Editorial Layout) */}
        <About />

        {/* 4. Skills & Technical Toolkit */}
        <SkillsToolkit categories={portfolioData.skills} />

        {/* 5. Journey & Milestones (Visual Timeline) */}
        <ExperienceJourney timeline={portfolioData.timeline} />

        {/* 6. Achievements & Honors */}
        <Achievements achievements={portfolioData.achievements} />

        {/* 7. Final Contact Section & Direct Inquiry */}
        <ContactSection personal={portfolioData.personal} />
      </main>

      {/* Footer */}
      <Footer personal={portfolioData.personal} />
    </div>
  );
}
