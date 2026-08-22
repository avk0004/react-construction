import React from 'react';
import { ArrowRight, Compass, Shield, Building2, Sparkles, Box } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';
import img0 from '../../Assets/0.png';
import img1 from '../../Assets/1.png';
import img2 from '../../Assets/2.png';
import img4 from '../../Assets/4.png';
import img5 from '../../Assets/5.png';

interface ApproachProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ApproachSection: React.FC<ApproachProps> = ({ onSelectService }) => {
  const services = [
    {
      num: '01',
      title: 'ARCHITECTURE & PLANNING',
      tag: 'DESIGN INTELLIGENCE',
      icon: Compass,
      desc: 'From initial concepts to detailed planning, we develop spaces that balance function, form and context.',
      color: 'from-[#2A2825] to-[#1C1B1A]',
      accent: '#9E6945',
      image: img1,
    },
    {
      num: '02',
      title: 'RESIDENTIAL CONSTRUCTION',
      tag: 'BESPOKE LIVING',
      icon: Sparkles,
      desc: 'Bespoke homes built with precision, durable materials and an uncompromising approach to quality.',
      color: 'from-[#322F2B] to-[#201E1C]',
      accent: '#BA8059',
      image: img2,
    },
    {
      num: '03',
      title: 'COMMERCIAL CONSTRUCTION',
      tag: 'ENTERPRISE SPACES',
      icon: Building2,
      desc: 'High-performance commercial environments designed for people, business and long-term value.',
      color: 'from-[#262422] to-[#171615]',
      accent: '#9E6945',
      image: img4,
    },
    {
      num: '04',
      title: 'RENOVATION & RESTORATION',
      tag: 'HERITAGE PRESERVATION',
      icon: Shield,
      desc: 'We transform existing structures while preserving their character and unlocking their potential.',
      color: 'from-[#2D2A26] to-[#1A1918]',
      accent: '#C58F6B',
      image: img5,
    },
  ];

  return (
    <section id="services" className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2]">
      
      {/* SECTION 02: OUR APPROACH */}
      <div className="border-b border-[#D6CEC2]">
        <div className="grid grid-cols-1 lg:grid-cols-2 max-w-[1920px] mx-auto min-h-[580px]">
          
          {/* Left Column Content */}
          <div className="flex flex-col justify-between pl-6 sm:pl-10 lg:pl-16 pr-6 sm:pr-10 lg:pr-12 pt-12 pb-12">
            <div>
              {/* Header Index */}
              <div className="flex items-start gap-6 sm:gap-8">
                <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
                  02
                </span>
                <div className="relative flex flex-col items-center">
                  <div className="w-[1px] h-20 bg-[#5A5751]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
                </div>
                <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold">
                  OUR APPROACH
                </div>
              </div>

              {/* Title */}
              <div className="mt-8 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#181716]">
                  More than<br />
                  construction.<br />
                  <span className="italic text-[#9E6945] font-serif">
                    We shape the way<br />
                    people live.
                  </span>
                </h2>

                <p className="mt-8 text-sm sm:text-base text-[#4A4742] leading-relaxed max-w-md">
                  We bring architecture, engineering and craftsmanship together to create spaces that feel considered from every angle. Every project is built around its purpose, its environment and the people who will experience it.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button 
                onClick={() => onSelectService('OUR APPROACH')}
                className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
              >
                <span>DISCOVER OUR APPROACH</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Column: Architectural Visual Panel with 3D Tilt */}
          <div className="relative min-h-[420px] lg:min-h-full w-full overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D6CEC2] p-8 sm:p-12 flex flex-col justify-between group">
            
            {/* Background Image with Zoom on Hover */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 z-0" 
              style={{ backgroundImage: `url(${img0})` }} 
            />
            {/* Dark overlay for readability */}
            <div className="absolute inset-0 bg-[#121110]/50 z-0 pointer-events-none" />

            {/* Grid texture */}
            <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#9E6945_1px,transparent_1px)] [background-size:20px_20px] z-0" />

            {/* Geometric Architectural Motifs */}
            <div className="relative z-10 flex justify-between items-start">
              <div className="w-12 h-12 border border-[#9E6945]/40 flex items-center justify-center p-1.5 bg-[#9E6945]/10">
                <Box className="w-6 h-6 text-[#9E6945] stroke-1" />
              </div>
              <span className="text-[10px] font-mono tracking-widest text-[#ECE6DE]/50 uppercase">
                SPEC. 02-BIM / GRID 12M
              </span>
            </div>

            {/* Center Architectural Statement */}
            <div className="relative z-10 my-auto py-8">
              <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#9E6945] uppercase block mb-2">
                SYSTEMIC INTEGRATION
              </span>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#ECE6DE] max-w-sm leading-tight">
                Architectural Form with Material Honesty
              </h3>
              <p className="text-xs text-[#ECE6DE]/70 leading-relaxed max-w-xs mt-3">
                Seamless coordination between structural load paths, MEP integration, and daylight envelopes.
              </p>
            </div>

            {/* Floating Architectural 3D Tilt Color Card */}
            <TiltCard3D intensity={12} className="relative z-10">
              <div className="p-6 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow-2xl">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#9E6945] uppercase">
                    PHILOSOPHY 02
                  </span>
                  <span className="w-2 h-2 rounded-full bg-[#9E6945]" />
                </div>
                <h4 className="font-serif text-xl text-[#181716] leading-snug">
                  Considered Geometry & Purpose
                </h4>
                <div className="w-8 h-[1px] bg-[#181716]/20 my-3" />
                <p className="text-[11px] text-[#5A5751] leading-relaxed">
                  Harmony between cast concrete, natural daylight, and micro-climate landscaping.
                </p>
              </div>
            </TiltCard3D>

          </div>

        </div>
      </div>

      {/* SECTION 03: WHAT WE DO (4 3D TILT COLOR CARDS) */}
      <div className="max-w-[1920px] mx-auto py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 px-6 sm:px-10 lg:px-16 mb-12">
          
          {/* Section Index & Subtitle */}
          <div className="lg:col-span-3 flex items-start gap-6">
            <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
              03
            </span>
            <div className="relative flex flex-col items-center">
              <div className="w-[1px] h-16 bg-[#5A5751]/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
            </div>
            <div>
              <div className="text-[11px] font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold mb-4">
                WHAT WE DO
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl text-[#181716] leading-tight">
                From first sketch<br />
                to final detail.
              </h3>
            </div>
          </div>

          {/* 4 Service 3D Tilt Color Cards Grid */}
          <div className="lg:col-span-9 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <TiltCard3D
                  key={service.num}
                  intensity={14}
                  onClick={() => onSelectService(service.title)}
                  className="cursor-pointer h-full"
                >
                  <div className="bg-[#E5DFD6]/60 border border-[#D6CEC2] p-5 sm:p-6 flex flex-col justify-between hover:bg-[#E0D8CD] hover:border-[#9E6945]/60 transition-all group shadow-sm hover:shadow-xl h-full">
                    <div>
                      {/* Header Color Card */}
                      <div className="flex items-center justify-between mb-4 pb-2 border-b border-[#D6CEC2]/60">
                        <span className="text-xs font-sans font-bold tracking-widest text-[#9E6945]">
                          {service.num}
                        </span>
                        <span className="text-[9px] font-bold tracking-wider text-[#5A5751] bg-[#ECE6DE] px-2 py-0.5 border border-[#D6CEC2]">
                          {service.tag}
                        </span>
                      </div>
                      
                      {/* Architectural Service Graphic Panel with background image */}
                      <div className="w-full h-40 p-4 flex flex-col justify-between overflow-hidden mb-5 border border-[#C8BFB2] relative shadow-inner group">
                        <div 
                          className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                          style={{ backgroundImage: `url(${service.image})` }}
                        />
                        <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                        <div className="relative z-10 flex justify-between items-center">
                          <span className="text-[9px] font-mono text-[#ECE6DE]/80 tracking-widest uppercase">
                            TYPOLOGY {service.num}
                          </span>
                          <div className="p-1.5 bg-[#ECE6DE]/90 backdrop-blur-sm border border-white/40 shadow">
                            <Icon className="w-3.5 h-3.5 text-[#181716]" />
                          </div>
                        </div>

                        <div className="relative z-10">
                          <div className="w-8 h-[2px] mb-2" style={{ backgroundColor: service.accent }} />
                          <span className="text-[10px] font-bold tracking-wider text-[#ECE6DE] uppercase">
                            {service.title}
                          </span>
                        </div>
                      </div>

                      <h4 className="text-xs font-bold tracking-[0.18em] text-[#181716] uppercase mb-3">
                        {service.title}
                      </h4>

                      <p className="text-xs text-[#5A5751] leading-relaxed">
                        {service.desc}
                      </p>
                    </div>

                    <div className="mt-8 pt-4 border-t border-[#D6CEC2]/60 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#181716] uppercase group-hover:text-[#9E6945] transition-colors">
                      <span>EXPLORE SERVICE</span>
                      <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                    </div>
                  </div>
                </TiltCard3D>
              );
            })}
          </div>

        </div>
      </div>

    </section>
  );
};
