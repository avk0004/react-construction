import React, { useState, useEffect } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ApproachSection } from './components/ApproachSection';
import { ShowcaseSection } from './components/ShowcaseSection';
import { ProcessSection } from './components/ProcessSection';
import { MaterialsSection } from './components/MaterialsSection';
import { AboutSection } from './components/AboutSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { FooterSection } from './components/FooterSection';
import { ProjectModal } from './components/ProjectModal';
import { CustomCursor } from './components/CustomCursor';

gsap.registerPlugin(ScrollTrigger);

export const App: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [selectedProject, setSelectedProject] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  // Initialize Lenis Smooth Scroll & GSAP ScrollTrigger Integration
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      gestureOrientation: 'vertical',
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.8,
    });

    lenis.on('scroll', (e: { progress: number }) => {
      ScrollTrigger.update();
      setScrollProgress(e.progress);
    });

    const tickerCb = (time: number) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(tickerCb);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tickerCb);
      lenis.destroy();
    };
  }, []);

  const handleOpenProjectModal = (projectCode?: string) => {
    setSelectedProject(projectCode || 'NEW INQUIRY');
    setModalOpen(true);
  };

  const handleScrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative min-h-screen bg-[#ECE6DE] text-[#181716] font-sans selection:bg-[#9E6945] selection:text-white overflow-x-hidden">
      
      {/* Architectural Scroll Progress Indicator */}
      <div className="fixed top-0 left-0 right-0 h-[2.5px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-[#9E6945] transition-all duration-75"
          style={{ width: `${scrollProgress * 100}%` }}
        />
      </div>

      {/* Precision Custom Cursor */}
      <CustomCursor />

      {/* Header Navigation (Sticky) */}
      <Header onOpenProjectModal={() => handleOpenProjectModal('HEADER_CTA')} />

      {/* Main Sections */}
      <main>
        {/* 01 HERO SECTION (1:1 Pixel Exact Layout with Architectural Color Canvas) */}
        <Hero
          onOpenProjectModal={handleOpenProjectModal}
          onExploreWork={handleScrollToProjects}
        />

        {/* 02 & 03 OUR APPROACH & WHAT WE DO */}
        <ApproachSection onSelectService={(service) => handleOpenProjectModal(service)} />

        {/* 04 SELECTED WORK & STATS TICKER */}
        <ShowcaseSection onOpenProjectModal={handleOpenProjectModal} />

        {/* 05 OUR PROCESS (5-Step Alternating Timeline) */}
        <ProcessSection />

        {/* 06 MATERIAL & CRAFT */}
        <MaterialsSection onOpenProjectModal={() => handleOpenProjectModal('MATERIAL_SPEC')} />

        {/* 07 ABOUT US & MEET THE TEAM */}
        <AboutSection onOpenProjectModal={() => handleOpenProjectModal('TEAM_MEETING')} />

        {/* 08 TESTIMONIALS & RESIDENCE METRICS */}
        <TestimonialsSection />
      </main>

      {/* 09 CTA & ARCHITECTURAL FOOTER */}
      <FooterSection onOpenProjectModal={() => handleOpenProjectModal('FOOTER_CTA')} />

      {/* Interactive Consultation / Project Planner Modal */}
      <ProjectModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        initialProject={selectedProject}
      />
    </div>
  );
};

export default App;
