import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, ShieldCheck, Gem, Building, Trees, Maximize, Wrench } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';
import img15 from '../../Assets/15.png';
import img16 from '../../Assets/16.png';
import img17 from '../../Assets/17.png';
import img0 from '../../Assets/0.png';
import img1 from '../../Assets/1.png';

interface MaterialProps {
  onOpenProjectModal: () => void;
}

export const MaterialsSection: React.FC<MaterialProps> = ({ onOpenProjectModal }) => {
  const [selectedMaterial, setSelectedMaterial] = useState<string | null>(null);

  const materials = [
    {
      id: '01',
      name: 'NATURAL STONE',
      tagline: 'Built for permanence.',
      desc: 'Sourced from heritage quarries, our natural stone facades and surfaces age gracefully, developing rich patinas while withstanding extreme thermal cycles.',
      specs: ['Density: 2,650 kg/m³', 'Finish: Flamed & Honed', 'Compressive Strength: 140 MPa'],
      gradient: 'from-[#3A332C] via-[#2D2721] to-[#1C1814]',
      icon: Gem,
      image: img15,
    },
    {
      id: '02',
      name: 'RAW CONCRETE',
      tagline: 'Structure with character.',
      desc: 'Formwork textured with Douglas fir boards yields board-marked architectural concrete with unmatched structural honesty.',
      specs: ['Grade: M45 Self-Compacting', 'Reinforcement: High-Yield TMT', 'Texture: Board-formed'],
      gradient: 'from-[#42403D] via-[#2F2D2A] to-[#1E1D1B]',
      icon: Building,
      image: img16,
    },
    {
      id: '03',
      name: 'SOLID TIMBER',
      tagline: 'Warmth through material.',
      desc: 'FSC-certified teak and oak treated with natural biopolymer oils to impart tactile organic warmth to ceilings, acoustic screens and cladding.',
      specs: ['Moisture Content: 9-11%', 'Treatment: Zero-VOC Bio-Oil', 'Acoustic Rating: NRC 0.85'],
      gradient: 'from-[#4D3B2C] via-[#382B1F] to-[#241B13]',
      icon: Trees,
      image: img17,
    },
    {
      id: '04',
      name: 'ARCHITECTURAL GLASS',
      tagline: 'Light as an element.',
      desc: 'Low-iron, double-glazed structural panels with micro-ceramic solar coatings maximize daylight while exceeding thermal isolation standards.',
      specs: ['U-Value: 1.1 W/m²K', 'Light Transmission: 78%', 'Sound Reduction: 42 dB'],
      gradient: 'from-[#2C383B] via-[#1E2729] to-[#13191A]',
      icon: Maximize,
      image: img0,
    },
    {
      id: '05',
      name: 'METAL',
      tagline: 'Precision in every connection.',
      desc: 'Custom extruded bronze and blackened architectural steel hand-welded with zero-tolerance geometric discipline.',
      specs: ['Alloy: Architectural Bronze / Mild Steel', 'Finish: Hand-rubbed Patina', 'Tolerance: ±0.5mm'],
      gradient: 'from-[#33312E] via-[#22211F] to-[#141413]',
      icon: Wrench,
      image: img1,
    },
  ];

  return (
    <section id="materials" className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2]">
      
      {/* SECTION 06: MATERIAL & CRAFT */}
      <div className="max-w-[1920px] mx-auto pt-16 lg:pt-20 px-6 sm:px-10 lg:px-16 pb-12">
        
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          
          <div className="lg:col-span-5 flex items-start gap-6 sm:gap-8">
            <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
              06
            </span>
            <div className="relative flex flex-col items-center">
              <div className="w-[1px] h-20 bg-[#5A5751]/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
            </div>

            <div>
              <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold mb-3">
                MATERIAL & CRAFT
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#181716]">
                The details make<br />
                the <span className="italic text-[#9E6945] font-serif">difference.</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[#4A4742] max-w-md">
                From the structure beneath the surface to the final finish you see every day, we believe quality lives in the details. We carefully select materials, finishes and construction techniques that are made to endure.
              </p>

              <button 
                onClick={() => setSelectedMaterial('01')}
                className="mt-8 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
              >
                <span>EXPLORE OUR MATERIAL APPROACH</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* 01 Natural Stone Large 3D Tilt Card Panel */}
          <div className="lg:col-span-7">
            <TiltCard3D
              intensity={12}
              onClick={() => setSelectedMaterial('01')}
              className="cursor-pointer"
            >
              <div className="p-8 flex flex-col justify-between overflow-hidden relative min-h-[320px] sm:min-h-[380px] border border-[#D6CEC2] shadow-xl group">
                {/* Background Image with Zoom on Hover */}
                <div 
                  className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 z-0"
                  style={{ backgroundImage: `url(${img15})` }}
                />
                <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                <div className="relative z-10 flex justify-between items-start">
                  {/* Architectural Color Card */}
                  <div className="p-5 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow-xl max-w-xs">
                    <span className="text-xs font-sans font-bold tracking-widest text-[#9E6945]">01 — MATERIAL SPEC</span>
                    <h3 className="text-sm font-bold tracking-[0.2em] text-[#181716] uppercase mt-1">NATURAL STONE</h3>
                    <p className="text-[11px] tracking-wider text-[#5A5751] uppercase mt-0.5">Built for permanence.</p>
                    <div className="w-6 h-[1px] bg-[#9E6945] my-2" />
                    <span className="text-[10px] text-[#181716] font-semibold flex items-center gap-1.5">
                      <ShieldCheck className="w-3 h-3 text-[#9E6945]" />
                      QUARRY SOURCED • 100-YR LIFE
                    </span>
                  </div>

                  <Gem className="w-8 h-8 text-[#9E6945] stroke-1" />
                </div>

                <div className="relative z-10 mt-8 text-right">
                  <span className="text-xs font-mono text-[#ECE6DE]/60 tracking-widest uppercase block">
                    COMPRESSIVE STRENGTH: 140 MPA
                  </span>
                  <span className="text-xs font-serif italic text-[#9E6945]">
                    Flamed & Honed Finish
                  </span>
                </div>
              </div>
            </TiltCard3D>
          </div>

        </div>

        {/* Middle 3-Column Materials 3D Tilt Color Cards (02 Concrete, 03 Timber, 04 Glass) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
          
          {/* 02 RAW CONCRETE */}
          <TiltCard3D
            intensity={16}
            onClick={() => setSelectedMaterial('02')}
            className="cursor-pointer h-full"
          >
            <div className="h-60 sm:h-68 p-5 flex flex-col justify-between overflow-hidden border border-[#D6CEC2] shadow-md hover:shadow-xl transition-all h-full relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                style={{ backgroundImage: `url(${img16})` }}
              />
              <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

              <div className="relative z-10 flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-[#ECE6DE]/60 uppercase">GRADE M45</span>
                <Building className="w-5 h-5 text-[#ECE6DE]" />
              </div>
              
              {/* Color Card */}
              <div className="relative z-10 p-4 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow">
                <span className="text-[10px] font-sans font-bold tracking-widest text-[#9E6945]">02</span>
                <h4 className="text-xs font-bold tracking-[0.2em] text-[#181716] uppercase mt-0.5">RAW CONCRETE</h4>
                <p className="text-[10px] tracking-wider text-[#5A5751] uppercase">Structure with character.</p>
              </div>
            </div>
          </TiltCard3D>

          {/* 03 SOLID TIMBER */}
          <TiltCard3D
            intensity={16}
            onClick={() => setSelectedMaterial('03')}
            className="cursor-pointer h-full"
          >
            <div className="h-60 sm:h-68 p-5 flex flex-col justify-between overflow-hidden border border-[#D6CEC2] shadow-md hover:shadow-xl transition-all h-full relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                style={{ backgroundImage: `url(${img17})` }}
              />
              <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

              <div className="relative z-10 flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-[#ECE6DE]/60 uppercase">FSC CERTIFIED</span>
                <Trees className="w-5 h-5 text-[#ECE6DE]" />
              </div>
              
              {/* Color Card */}
              <div className="relative z-10 p-4 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow">
                <span className="text-[10px] font-sans font-bold tracking-widest text-[#9E6945]">03</span>
                <h4 className="text-xs font-bold tracking-[0.2em] text-[#181716] uppercase mt-0.5">SOLID TIMBER</h4>
                <p className="text-[10px] tracking-wider text-[#5A5751] uppercase">Warmth through material.</p>
              </div>
            </div>
          </TiltCard3D>

          {/* 04 ARCHITECTURAL GLASS */}
          <TiltCard3D
            intensity={16}
            onClick={() => setSelectedMaterial('04')}
            className="cursor-pointer h-full"
          >
            <div className="h-60 sm:h-68 p-5 flex flex-col justify-between overflow-hidden border border-[#D6CEC2] shadow-md hover:shadow-xl transition-all h-full relative group">
              <div 
                className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                style={{ backgroundImage: `url(${img0})` }}
              />
              <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

              <div className="relative z-10 flex justify-between items-center">
                <span className="text-[10px] font-mono tracking-widest text-[#ECE6DE]/60 uppercase">LOW-E DOUBLE GLAZED</span>
                <Maximize className="w-5 h-5 text-[#ECE6DE]" />
              </div>
              
              {/* Color Card */}
              <div className="relative z-10 p-4 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow">
                <span className="text-[10px] font-sans font-bold tracking-widest text-[#9E6945]">04</span>
                <h4 className="text-xs font-bold tracking-[0.2em] text-[#181716] uppercase mt-0.5">ARCHITECTURAL GLASS</h4>
                <p className="text-[10px] tracking-wider text-[#5A5751] uppercase">Light as an element.</p>
              </div>
            </div>
          </TiltCard3D>

        </div>

        {/* 05 Full-width Metal 3D Tilt Card Banner */}
        <TiltCard3D
          intensity={8}
          onClick={() => setSelectedMaterial('05')}
          className="cursor-pointer w-full"
        >
          <div className="h-44 sm:h-52 w-full p-6 sm:p-8 flex items-center justify-between overflow-hidden border border-[#D6CEC2] shadow-md hover:shadow-xl transition-all relative group">
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
              style={{ backgroundImage: `url(${img1})` }}
            />
            <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

            {/* Color Card */}
            <div className="relative z-10 p-4 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow max-w-xs">
              <span className="text-xs font-sans font-bold tracking-widest text-[#9E6945]">05</span>
              <h4 className="text-xs font-bold tracking-[0.2em] text-[#181716] uppercase mt-1">METAL JOINERY</h4>
              <p className="text-[10px] tracking-wider text-[#5A5751] uppercase">Precision in every connection.</p>
            </div>

            <div className="relative z-10 text-right flex items-center gap-4 text-[#ECE6DE]/90">
              <span className="text-xs font-mono tracking-widest uppercase hidden sm:inline">TOLERANCE ±0.5MM</span>
              <Wrench className="w-6 h-6 text-[#ECE6DE]" />
            </div>
          </div>
        </TiltCard3D>

      </div>

      {/* PHILOSOPHY QUOTE BAR */}
      <div className="border-t border-[#D6CEC2] bg-[#E5DFD6]/40 py-10 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1920px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          
          <div className="flex items-center gap-6">
            <div className="w-8 h-8 border border-[#181716] flex items-center justify-center p-1">
              <div className="w-full h-full border border-[#181716] relative">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-[#181716]" />
              </div>
            </div>
            <div className="font-serif text-2xl sm:text-3xl text-[#181716]">
              Good construction is measured in years.<br className="hidden sm:inline" />
              Great construction is <span className="italic text-[#9E6945] font-serif">remembered in details.</span>
            </div>
          </div>

          <button 
            onClick={onOpenProjectModal}
            className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 shrink-0 group"
          >
            <span>DISCOVER WHO WE ARE</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>

        </div>
      </div>

      {/* Material Detailed Inspection Modal */}
      <AnimatePresence>
        {selectedMaterial && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4 sm:p-6"
            onClick={() => setSelectedMaterial(null)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#ECE6DE] text-[#181716] max-w-xl w-full p-8 border border-white/20 shadow-2xl relative"
            >
              {(() => {
                const item = materials.find((m) => m.id === selectedMaterial);
                if (!item) return null;
                return (
                  <div>
                    <div className="flex justify-between items-start border-b border-[#D6CEC2] pb-4 mb-6">
                      <div>
                        <span className="text-xs font-sans text-[#9E6945] tracking-widest">{item.id} — SPECIFICATION</span>
                        <h3 className="font-serif text-3xl text-[#181716] mt-1">{item.name}</h3>
                        <p className="text-xs tracking-wider text-[#5A5751] uppercase">{item.tagline}</p>
                      </div>
                      <button
                        onClick={() => setSelectedMaterial(null)}
                        className="w-8 h-8 rounded-full border border-[#181716]/20 flex items-center justify-center hover:bg-[#181716] hover:text-white transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-sm text-[#4A4742] leading-relaxed mb-6">
                      {item.desc}
                    </p>

                    <div className="bg-[#E0D8CD] p-4 mb-6">
                      <div className="text-[11px] font-bold tracking-widest uppercase text-[#181716] mb-2">Technical Standards</div>
                      <ul className="space-y-1.5 text-xs text-[#5A5751]">
                        {item.specs.map((spec, i) => (
                          <li key={i} className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#9E6945]" />
                            <span>{spec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <button
                      onClick={() => {
                        setSelectedMaterial(null);
                        onOpenProjectModal();
                      }}
                      className="w-full py-3 bg-[#181716] hover:bg-[#333] text-white text-xs font-semibold tracking-[0.2em] uppercase transition-colors"
                    >
                      REQUEST SAMPLES & SPEC SHEET
                    </button>
                  </div>
                );
              })()}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
