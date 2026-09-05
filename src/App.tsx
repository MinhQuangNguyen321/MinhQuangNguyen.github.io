import React from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { RoadmapSection } from './components/RoadmapSection';
import { ProjectsSection } from './components/ProjectsSection';
import { StatsSection } from './components/StatsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { AmbientGlow } from './components/AmbientGlow';

export const App: React.FC = () => {
  return (
    <div className="min-h-screen relative flex flex-col justify-between overflow-x-hidden">
      {/* Floating Pill Navigation */}
      <Navbar />

      <main>
        {/* Hero with Editorial Header & Terminal Bio */}
        <Hero />

        {/* Interactive Roadmap & Tech Stack Matrix */}
        <RoadmapSection />

        {/* Featured Projects Showcase */}
        <ProjectsSection />

        {/* GitHub Stats & Academic Foundations */}
        <StatsSection />

        {/* Contact Hub with Confetti & Direct Inquiries */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* 21Oaks-inspired Ambient Glow Controller */}
      <AmbientGlow />
    </div>
  );
};

export default App;
