import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Layers, Eye, MapPin } from 'lucide-react';
import { HeroWebGL } from './HeroWebGL';
import { TiltCard3D } from './TiltCard3D';

interface HeroProps {
  onOpenProjectModal: (projectCode?: string) => void;
  onExploreWork: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenProjectModal, onExploreWork }) => {
  const [blueprintMode, setBlueprintMode] = useState(false);

  return (
    <section className="relative w-full min-h-[calc(100vh-5rem)] lg:min-h-[calc(100vh-6rem)] bg-[#ECE6DE] flex flex-col justify-between overflow-hidden border-b border-[#D6CEC2]">
      
      {/* Main Split Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 flex-1 w-full max-w-[1920px] mx-auto">
        
        {/* LEFT COLUMN: Editorial Architectural Content */}
        <div className="flex flex-col justify-between pl-6 sm:pl-10 lg:pl-16 pr-6 sm:pr-10 lg:pr-12 pt-8 sm:pt-12 pb-10 lg:pb-12 z-20">
          
          {/* Top Index & Sub-tagline */}
          <div className="flex items-start gap-6 sm:gap-8">
            <motion.span 
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]"
            >
              01
            </motion.span>

            {/* Vertical Line with Decorative Terracotta Accent Dot */}
            <div className="relative flex flex-col items-center">
              <motion.div 
                initial={{ height: 0 }}
                animate={{ height: 96 }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
                className="w-[1px] bg-[#5A5751]/40"
              />
              <motion.div 
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ duration: 0.4, delay: 0.9 }}
                className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5"
              />
            </div>

            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold leading-relaxed"
            >
              BUILDING SPACES<br />
              SHAPING LIVES
            </motion.div>
          </div>

          {/* Center Main Typography & CTA */}
          <div className="my-8 sm:my-12 lg:my-10 max-w-xl">
            {/* Monumental Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif text-5xl sm:text-7xl lg:text-[5.3rem] xl:text-[5.9rem] leading-[0.98] tracking-[-0.02em] text-[#181716]"
            >
              Built for<br />
              the way<br />
              <span className="italic font-normal text-[#9E6945] font-serif pr-2">
                you live.
              </span>
            </motion.h1>

            {/* Subtitle Description */}
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 sm:mt-8 text-sm sm:text-base lg:text-[1.05rem] text-[#4A4742] font-normal leading-relaxed max-w-md"
            >
              We design and construct contemporary spaces where thoughtful architecture meets disciplined craftsmanship.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 sm:mt-12 flex flex-wrap items-center gap-6 sm:gap-10"
            >
              {/* Primary Black Button */}
              <button
                onClick={() => onOpenProjectModal('PROJECT 024')}
                className="px-8 sm:px-10 py-4 bg-[#141413] hover:bg-[#282725] text-[#ECE6DE] text-xs font-semibold tracking-[0.2em] flex items-center gap-4 transition-all duration-300 shadow-md group hover:shadow-xl hover:scale-105"
              >
                <span>START A PROJECT</span>
                <ArrowRight className="w-4 h-4 text-[#ECE6DE] transition-transform duration-300 group-hover:translate-x-1.5" />
              </button>

              {/* Secondary Underline Link */}
              <button
                onClick={onExploreWork}
                className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors duration-200"
              >
                VIEW OUR WORK
              </button>
            </motion.div>
          </div>

          {/* Bottom Architectural Ticker */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="pt-6 border-t border-[#D6CEC2] text-[11px] font-medium tracking-[0.25em] text-[#5A5751] uppercase"
          >
            ARCHITECTURE &nbsp;•&nbsp; CONSTRUCTION &nbsp;•&nbsp; DEVELOPMENT
          </motion.div>

        </div>

        {/* RIGHT COLUMN: Architectural 3D WebGL Canvas & Interactive 3D Tilt Card */}
        <div className="relative min-h-[520px] lg:min-h-full w-full bg-gradient-to-br from-[#1E1C1A] via-[#141413] to-[#0D0D0C] overflow-hidden group flex items-center justify-center">
          
          {/* Architectural Background Pattern & Ambient Lighting */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#9E6945_1px,transparent_1px)] [background-size:24px_24px]" />
          
          {/* Subtle Architectural Gradient Glow */}
          <div className="absolute -top-24 -right-24 w-96 h-96 bg-[#9E6945]/20 rounded-full blur-3xl pointer-events-none animate-pulse" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-[#ECE6DE]/5 rounded-full blur-3xl pointer-events-none" />

          {/* Interactive Three.js 3D Architectural Villa Canvas */}
          <HeroWebGL blueprintMode={blueprintMode} />

          {/* 3D Center Floating Architecture Tag */}
          <div className="absolute top-1/2 -translate-y-1/2 left-8 z-10 hidden xl:block pointer-events-none">
            <TiltCard3D intensity={10}>
              <div className="p-4 bg-black/40 backdrop-blur-md border border-white/10 text-left shadow-2xl">
                <span className="text-[9px] font-mono tracking-widest text-[#9E6945] uppercase block">
                  3D BIM ARCHITECTURE
                </span>
                <p className="font-serif text-lg text-[#ECE6DE]">Bespoke Concrete Villa</p>
                <div className="flex items-center gap-2 mt-1 text-[9px] text-white/50">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#9E6945]" />
                  <span>360° Realtime View</span>
                </div>
              </div>
            </TiltCard3D>
          </div>

          {/* Top Left Floating Architectural Status Color Card */}
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="absolute top-6 left-6 z-20"
          >
            <TiltCard3D intensity={8}>
              <div className="px-4 py-2.5 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/40 shadow-lg flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#9E6945] animate-pulse" />
                <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#181716] uppercase flex items-center gap-1.5">
                  <MapPin className="w-3 h-3 text-[#9E6945]" />
                  FEATURED RESIDENCE • 2026
                </span>
              </div>
            </TiltCard3D>
          </motion.div>

          {/* Blueprint Shader Mode Toggle Overlay Badge */}
          <div className="absolute top-6 right-6 z-20 flex items-center gap-2">
            <button
              onClick={() => setBlueprintMode(!blueprintMode)}
              className="px-4 py-2.5 rounded-full bg-[#141413]/85 hover:bg-[#141413] backdrop-blur-md border border-white/20 text-[#ECE6DE] text-[10px] tracking-[0.15em] uppercase font-semibold flex items-center gap-2 transition-all duration-200 shadow-xl hover:scale-105"
              title="Toggle interactive 3D blueprint wireframe"
            >
              {blueprintMode ? <Eye className="w-3.5 h-3.5 text-[#9E6945]" /> : <Layers className="w-3.5 h-3.5 text-[#9E6945]" />}
              <span>{blueprintMode ? 'SOLID 3D VIEW' : '3D BLUEPRINT'}</span>
            </button>
          </div>

          {/* FLOATING 3D TILT GLASSMORPHIC COLOR CARD (Bottom-Right, matching hero.png) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="absolute bottom-6 sm:bottom-10 right-6 sm:right-10 z-20 w-[270px] sm:w-[310px]"
          >
            <TiltCard3D
              intensity={20}
              glareEffect={true}
              onClick={() => onOpenProjectModal('PROJECT 024')}
              className="cursor-pointer"
            >
              <div className="p-6 sm:p-7 backdrop-blur-xl bg-[#ECE6DE]/90 hover:bg-[#ECE6DE] border border-white/60 shadow-2xl transition-all duration-300 ring-1 ring-white/30">
                {/* Project Index */}
                <div className="flex items-center justify-between">
                  <span className="text-[11px] tracking-[0.25em] text-[#181716] font-semibold uppercase">
                    PROJECT 024
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#9E6945]" />
                </div>

                {/* Hairline Divider */}
                <div className="w-8 h-[1px] bg-[#181716]/30 my-4" />

                {/* Project Title & Location */}
                <div className="space-y-1">
                  <div className="text-xs tracking-[0.2em] font-bold text-[#181716] uppercase">
                    PRIVATE RESIDENCE
                  </div>
                  <div className="text-[11px] tracking-[0.18em] text-[#5A5751] uppercase">
                    CHENNAI, INDIA
                  </div>
                </div>

                {/* Hairline Divider */}
                <div className="w-8 h-[1px] bg-[#181716]/30 my-4" />

                {/* Specifications */}
                <div className="space-y-1">
                  <div className="text-[11px] tracking-[0.18em] text-[#5A5751] uppercase">
                    3,800 SQ.FT.
                  </div>
                  <div className="text-[11px] tracking-[0.18em] text-[#5A5751] uppercase">
                    COMPLETED 2026
                  </div>
                </div>

                {/* Action Link */}
                <div className="mt-6 pt-2 flex items-center justify-between group/link">
                  <span className="text-[11px] font-bold tracking-[0.2em] text-[#181716] uppercase group-hover/link:text-[#9E6945] transition-colors">
                    VIEW PROJECT
                  </span>
                  <ArrowRight className="w-4 h-4 text-[#181716] group-hover/link:text-[#9E6945] transition-transform duration-300 group-hover/link:translate-x-1.5" />
                </div>
              </div>
            </TiltCard3D>
          </motion.div>

        </div>

      </div>

    </section>
  );
};
