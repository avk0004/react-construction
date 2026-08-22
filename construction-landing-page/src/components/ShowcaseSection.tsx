import React from 'react';
import { ArrowRight, Award, Building, Home, Factory, History } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';
import img6 from '../../Assets/6.png';
import img7 from '../../Assets/7.png';
import img8 from '../../Assets/8.png';
import img9 from '../../Assets/9.png';

interface ShowcaseProps {
  onOpenProjectModal: (projectName: string) => void;
}

export const ShowcaseSection: React.FC<ShowcaseProps> = ({ onOpenProjectModal }) => {
  const stats = [
    { value: '15+', label: 'YEARS OF EXPERIENCE' },
    { value: '120+', label: 'PROJECTS COMPLETED' },
    { value: '2.4M+', label: 'SQ. FT. DELIVERED' },
    { value: '98%', label: 'CLIENT SATISFACTION' },
    { value: '4', label: 'CITIES SERVED' },
  ];

  return (
    <section id="projects" className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2]">
      
      {/* SECTION 04: SELECTED WORK */}
      <div className="max-w-[1920px] mx-auto pt-16 lg:pt-20 px-6 sm:px-10 lg:px-16">
        
        {/* Top Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 items-end">
          
          <div className="lg:col-span-5 flex items-start gap-6 sm:gap-8">
            <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
              04
            </span>
            <div className="relative flex flex-col items-center">
              <div className="w-[1px] h-20 bg-[#5A5751]/40" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
            </div>

            <div>
              <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold mb-3">
                SELECTED WORK
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#181716]">
                Spaces we've<br />
                brought to life.
              </h2>
              <p className="mt-6 text-sm sm:text-base text-[#4A4742] max-w-sm">
                Each project is a collaboration of vision, craft and precision—built to stand the test of time.
              </p>

              <button 
                onClick={() => onOpenProjectModal('ALL PROJECTS')}
                className="mt-8 text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
              >
                <span>VIEW ALL PROJECTS</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Top Featured Project 3D Tilt Card: The Courtyard House */}
          <div className="lg:col-span-7">
            <TiltCard3D
              intensity={10}
              onClick={() => onOpenProjectModal('The Courtyard House')}
              className="cursor-pointer"
            >
              <div className="bg-[#E5DFD6]/70 hover:bg-[#E5DFD6] border border-[#D6CEC2] p-6 lg:p-8 flex flex-col md:flex-row gap-6 items-center shadow-lg hover:shadow-2xl transition-all">
                <div className="w-full md:w-3/5 h-64 sm:h-72 p-6 flex flex-col justify-between overflow-hidden border border-[#C8BFB2] relative group">
                  {/* Background Image with Zoom on Hover */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 z-0"
                    style={{ backgroundImage: `url(${img6})` }}
                  />
                  <div className="absolute inset-0 bg-black/40 z-0 pointer-events-none" />

                  <div className="relative z-10 flex justify-between items-start">
                    <div className="p-2.5 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow flex items-center gap-2">
                      <Award className="w-3.5 h-3.5 text-[#9E6945]" />
                      <span className="text-[9px] font-bold tracking-widest uppercase text-[#181716]">
                        AIA ARCHITECTURAL EXCELLENCE
                      </span>
                    </div>
                    <Home className="w-6 h-6 text-[#ECE6DE] stroke-1" />
                  </div>

                  <div className="relative z-10">
                    <span className="text-[10px] font-mono tracking-widest text-[#9E6945] uppercase">
                      PROJECT ID: 024-CH-RES
                    </span>
                    <h3 className="font-serif text-2xl text-[#ECE6DE] mt-1">
                      Central Courtyard & Atrium Residence
                    </h3>
                    <div className="w-8 h-[1px] bg-[#9E6945] my-2" />
                    <span className="text-[10px] tracking-wider text-[#ECE6DE]/90 uppercase">
                      3,800 SQ.FT. • COMPLETED 2026
                    </span>
                  </div>
                </div>

                <div className="w-full md:w-2/5 flex flex-col justify-between h-full space-y-4">
                  <div>
                    <span className="text-xs font-sans font-semibold tracking-widest text-[#9E6945]">01 —</span>
                    <h3 className="font-serif text-2xl sm:text-3xl text-[#181716] mt-2 mb-1">
                      The Courtyard House
                    </h3>
                    <div className="text-[11px] tracking-wider text-[#5A5751] uppercase mb-4">
                      Residential • Chennai, India
                    </div>
                    <p className="text-xs text-[#5A5751] leading-relaxed">
                      A contemporary home organized around a central courtyard, creating light, privacy and a strong connection to nature.
                    </p>
                  </div>

                  <div className="pt-4 border-t border-[#D6CEC2]/60 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#181716] uppercase hover:text-[#9E6945] transition-colors">
                    <span>VIEW PROJECT</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </div>
              </div>
            </TiltCard3D>
          </div>

        </div>

        {/* 3 Secondary Showcase 3D Tilt Color Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          
          {/* Card 02: Oak Residence */}
          <TiltCard3D
            intensity={16}
            onClick={() => onOpenProjectModal('Oak Residence')}
            className="cursor-pointer h-full"
          >
            <div className="bg-[#E5DFD6]/60 border border-[#D6CEC2] p-6 flex flex-col justify-between group shadow-sm hover:shadow-xl transition-all h-full">
              <div>
                <div className="w-full h-52 p-5 flex flex-col justify-between overflow-hidden mb-6 border border-[#C8BFB2] relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                    style={{ backgroundImage: `url(${img7})` }}
                  />
                  <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                  <div className="relative z-10 flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-[#ECE6DE]/80 uppercase">
                      02 / COIMBATORE
                    </span>
                    <Building className="w-4 h-4 text-[#ECE6DE]" />
                  </div>
                  {/* Floating Color Card */}
                  <div className="relative z-10 px-3 py-2 bg-[#ECE6DE]/90 backdrop-blur-sm border border-white/40 text-[9px] font-bold tracking-widest uppercase text-[#181716] self-start">
                    4,200 SQ.FT. • MINIMALIST OAK VILLA
                  </div>
                </div>

                <span className="text-xs font-sans font-semibold tracking-widest text-[#9E6945]">02 —</span>
                <h4 className="font-serif text-2xl text-[#181716] mt-1 mb-1">Oak Residence</h4>
                <div className="text-[11px] tracking-wider text-[#5A5751] uppercase mb-3">Residential • Coimbatore, India</div>
                <p className="text-xs text-[#5A5751] leading-relaxed">
                  A warm, minimal residence that blends raw materials with tactile finishes.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#D6CEC2]/60 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#181716] uppercase group-hover:text-[#9E6945] transition-colors">
                <span>VIEW PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </TiltCard3D>

          {/* Card 03: Axis Commercial */}
          <TiltCard3D
            intensity={16}
            onClick={() => onOpenProjectModal('Axis Commercial')}
            className="cursor-pointer h-full"
          >
            <div className="bg-[#E5DFD6]/60 border border-[#D6CEC2] p-6 flex flex-col justify-between group shadow-sm hover:shadow-xl transition-all h-full">
              <div>
                <div className="w-full h-52 p-5 flex flex-col justify-between overflow-hidden mb-6 border border-[#C8BFB2] relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                    style={{ backgroundImage: `url(${img8})` }}
                  />
                  <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                  <div className="relative z-10 flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-[#ECE6DE]/80 uppercase">
                      03 / BANGALORE
                    </span>
                    <Factory className="w-4 h-4 text-[#ECE6DE]" />
                  </div>
                  {/* Floating Color Card */}
                  <div className="relative z-10 px-3 py-2 bg-[#ECE6DE]/90 backdrop-blur-sm border border-white/40 text-[9px] font-bold tracking-widest uppercase text-[#181716] self-start">
                    42,000 SQ.FT. • COMMERCIAL HQ
                  </div>
                </div>

                <span className="text-xs font-sans font-semibold tracking-widest text-[#9E6945]">03 —</span>
                <h4 className="font-serif text-2xl text-[#181716] mt-1 mb-1">Axis Commercial</h4>
                <div className="text-[11px] tracking-wider text-[#5A5751] uppercase mb-3">Commercial • Bangalore, India</div>
                <p className="text-xs text-[#5A5751] leading-relaxed">
                  A workplace designed for performance, collaboration and long-term value.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#D6CEC2]/60 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#181716] uppercase group-hover:text-[#9E6945] transition-colors">
                <span>VIEW PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </TiltCard3D>

          {/* Card 04: Heritage Revive */}
          <TiltCard3D
            intensity={16}
            onClick={() => onOpenProjectModal('Heritage Revive')}
            className="cursor-pointer h-full"
          >
            <div className="bg-[#E5DFD6]/60 border border-[#D6CEC2] p-6 flex flex-col justify-between group shadow-sm hover:shadow-xl transition-all h-full">
              <div>
                <div className="w-full h-52 p-5 flex flex-col justify-between overflow-hidden mb-6 border border-[#C8BFB2] relative">
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                    style={{ backgroundImage: `url(${img9})` }}
                  />
                  <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                  <div className="relative z-10 flex justify-between items-center">
                    <span className="text-[9px] font-mono tracking-widest text-[#ECE6DE]/80 uppercase">
                      04 / PUDUCHERRY
                    </span>
                    <History className="w-4 h-4 text-[#ECE6DE]" />
                  </div>
                  {/* Floating Color Card */}
                  <div className="relative z-10 px-3 py-2 bg-[#ECE6DE]/90 backdrop-blur-sm border border-white/40 text-[9px] font-bold tracking-widest uppercase text-[#181716] self-start">
                    HISTORIC RESTORATION • 2026
                  </div>
                </div>

                <span className="text-xs font-sans font-semibold tracking-widest text-[#9E6945]">04 —</span>
                <h4 className="font-serif text-2xl text-[#181716] mt-1 mb-1">Heritage Revive</h4>
                <div className="text-[11px] tracking-wider text-[#5A5751] uppercase mb-3">Renovation • Puducherry, India</div>
                <p className="text-xs text-[#5A5751] leading-relaxed">
                  Restoring the soul of an old structure with contemporary living.
                </p>
              </div>

              <div className="mt-8 pt-4 border-t border-[#D6CEC2]/60 flex items-center justify-between text-[11px] font-semibold tracking-wider text-[#181716] uppercase group-hover:text-[#9E6945] transition-colors">
                <span>VIEW PROJECT</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </div>
            </div>
          </TiltCard3D>

        </div>

      </div>

      {/* NUMBERS TICKER BAR */}
      <div className="border-t border-[#D6CEC2] bg-[#E5DFD6]/40 py-12 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          <div className="lg:col-span-4">
            <span className="text-[11px] font-sans tracking-[0.25em] text-[#9E6945] uppercase font-semibold">
              BUILT ON EXPERIENCE
            </span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#181716] mt-2 mb-4">
              Numbers that<br />
              reflect our journey.
            </h3>
            <button 
              onClick={() => onOpenProjectModal('EXPERIENCE')}
              className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
            >
              <span>SEE OUR IMPACT</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          <div className="lg:col-span-8 grid grid-cols-2 sm:grid-cols-5 gap-6 sm:gap-4 border-t lg:border-t-0 lg:border-l border-[#D6CEC2] pt-8 lg:pt-0 lg:pl-10">
            {stats.map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-serif text-4xl sm:text-5xl lg:text-6xl text-[#181716] font-normal tracking-tight">
                  {stat.value}
                </span>
                <span className="text-[10px] sm:text-[11px] tracking-[0.18em] text-[#5A5751] uppercase font-medium mt-2 leading-tight">
                  {stat.label}
                </span>
              </div>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};
