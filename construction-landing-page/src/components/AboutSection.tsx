import React from 'react';
import { ArrowRight, Crosshair, Eye, Box, Shield, Users, UserCheck } from 'lucide-react';
import { TiltCard3D } from './TiltCard3D';
import img2 from '../../Assets/2.png';

interface AboutProps {
  onOpenProjectModal: () => void;
}

export const AboutSection: React.FC<AboutProps> = ({ onOpenProjectModal }) => {
  const values = [
    {
      icon: Crosshair,
      title: 'INTENTION',
      desc: 'Every decision begins with purpose and ends with value.',
    },
    {
      icon: Eye,
      title: 'TRANSPARENCY',
      desc: 'We communicate clearly, share openly and build relationships that last.',
    },
    {
      icon: Box,
      title: 'CRAFTSMANSHIP',
      desc: 'Details matter. We take pride in the quality of every visible and invisible element.',
    },
    {
      icon: Shield,
      title: 'ACCOUNTABILITY',
      desc: 'We take ownership of our work and stand by it, always.',
    },
  ];

  const team = [
    {
      name: 'ARJUN MENON',
      role: 'FOUNDER & PRINCIPAL ARCHITECT',
      badge: 'LEADERSHIP',
      initials: 'AM',
      color: 'from-[#3A322C] to-[#201B17]',
    },
    {
      name: 'MEERA IYER',
      role: 'DESIGN DIRECTOR',
      badge: 'DESIGN STUDIO',
      initials: 'MI',
      color: 'from-[#32363A] to-[#1C1E20]',
    },
    {
      name: 'KARTHIK RAO',
      role: 'PROJECT DIRECTOR',
      badge: 'EXECUTION',
      initials: 'KR',
      color: 'from-[#36322C] to-[#1F1C18]',
    },
    {
      name: 'VIVEK PRASAD',
      role: 'CONSTRUCTION MANAGER',
      badge: 'ENGINEERING',
      initials: 'VP',
      color: 'from-[#2C3432] to-[#181D1C]',
    },
    {
      name: 'NANDITA SHETTY',
      role: 'INTERIOR DESIGN LEAD',
      badge: 'INTERIORS',
      initials: 'NS',
      color: 'from-[#382E32] to-[#201A1C]',
    },
  ];

  return (
    <section id="about" className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2]">
      
      {/* 07 ABOUT US HERO & PHILOSOPHY */}
      <div className="border-b border-[#D6CEC2]">
        <div className="grid grid-cols-1 lg:grid-cols-12 max-w-[1920px] mx-auto min-h-[560px]">
          
          {/* Left Content */}
          <div className="lg:col-span-5 flex flex-col justify-between pl-6 sm:pl-10 lg:pl-16 pr-6 sm:pr-10 lg:pr-12 pt-12 pb-12">
            <div>
              <div className="flex items-start gap-6 sm:gap-8">
                <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
                  07
                </span>
                <div className="relative flex flex-col items-center">
                  <div className="w-[1px] h-20 bg-[#5A5751]/40" />
                  <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
                </div>
                <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold">
                  ABOUT US
                </div>
              </div>

              <div className="mt-8 max-w-xl">
                <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#181716]">
                  We build with<br />
                  purpose. We build<br />
                  for <span className="italic text-[#9E6945] font-serif">people.</span>
                </h2>

                <p className="mt-8 text-sm sm:text-base text-[#4A4742] leading-relaxed max-w-md">
                  We are a multidisciplinary team of architects, engineers and builders who believe great spaces begin with understanding people, place and purpose. Our work is guided by clarity, driven by craftsmanship and built on trust.
                </p>
              </div>
            </div>

            <div className="mt-10">
              <button 
                onClick={onOpenProjectModal}
                className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
              >
                <span>MORE ABOUT US</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>

          {/* Right Architectural Panel with 3D Tilt */}
          <div className="lg:col-span-7 relative min-h-[400px] lg:min-h-full w-full overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D6CEC2] p-8 sm:p-12 flex flex-col justify-between group">
            {/* Background Image with Zoom on Hover */}
            <div 
              className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 z-0"
              style={{ backgroundImage: `url(${img2})` }}
            />
            <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />

            <div className="relative z-10 flex justify-between items-start">
              <span className="text-[10px] font-mono tracking-widest text-[#ECE6DE]/75 uppercase">
                STUDIO EST. 2011 • CHENNAI
              </span>
              <Users className="w-6 h-6 text-[#ECE6DE] stroke-1" />
            </div>

            {/* Floating Philosophy 3D Tilt Color Card */}
            <TiltCard3D intensity={10} className="relative z-10 my-auto max-w-md">
              <div className="p-6 sm:p-8 backdrop-blur-md bg-[#ECE6DE]/90 border border-white/50 shadow-2xl">
                <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#9E6945] uppercase">
                  OUR PHILOSOPHY
                </span>
                <div className="w-8 h-[1px] bg-[#9E6945] my-3" />
                <div className="font-serif text-3xl sm:text-4xl text-[#181716] leading-tight">
                  Thoughtful design.<br />
                  Honest construction.<br />
                  <span className="italic text-[#9E6945]">Lasting impact.</span>
                </div>
              </div>
            </TiltCard3D>

            <div className="relative z-10 text-xs font-mono tracking-widest text-[#9E6945] uppercase">
              DISCIPLINED PRACTICE • SUSTAINABLE LIFE CYCLES
            </div>
          </div>

        </div>
      </div>

      {/* OUR VALUES (4-Grid + 15+ Years) */}
      <div className="border-b border-[#D6CEC2] bg-[#E5DFD6]/50 py-12 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          
          <div className="lg:col-span-1">
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#9E6945] uppercase">OUR VALUES</span>
            <h3 className="font-serif text-2xl text-[#181716] mt-2 mb-4">
              The principles<br />
              behind<br />
              everything<br />
              we build.
            </h3>
            <div className="w-6 h-6 border border-[#181716] relative flex items-center justify-center p-1 mt-4">
              <div className="w-full h-full border border-[#181716] relative">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-[#181716]" />
              </div>
            </div>
          </div>

          {values.map((v) => {
            const Icon = v.icon;
            return (
              <div key={v.title} className="lg:col-span-1 border-t md:border-t-0 md:border-l border-[#D6CEC2] pt-6 md:pt-0 md:pl-6">
                <Icon className="w-6 h-6 text-[#181716] stroke-1 mb-4" />
                <h4 className="text-xs font-bold tracking-[0.2em] text-[#181716] uppercase mb-2">
                  {v.title}
                </h4>
                <p className="text-xs text-[#5A5751] leading-relaxed">
                  {v.desc}
                </p>
              </div>
            );
          })}

          <div className="lg:col-span-1 border-t lg:border-t-0 lg:border-l border-[#D6CEC2] pt-6 lg:pt-0 lg:pl-6">
            <span className="font-serif text-5xl text-[#181716]">15+</span>
            <div className="text-[10px] font-bold tracking-[0.2em] text-[#181716] uppercase mt-2">
              YEARS OF BUILDING EXCELLENCE
            </div>
            <div className="w-6 h-[1px] bg-[#181716]/30 my-2" />
            <p className="text-[11px] text-[#5A5751]">
              From homes to large-scale developments, we bring the same commitment to every project.
            </p>
          </div>

        </div>
      </div>

      {/* MEET THE TEAM (5 Team Members with 3D Tilt Color Cards) */}
      <div className="py-16 px-6 sm:px-10 lg:px-16 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-10">
          <div className="lg:col-span-3">
            <span className="text-[10px] font-bold tracking-[0.25em] text-[#9E6945] uppercase">MEET THE TEAM</span>
            <h3 className="font-serif text-3xl sm:text-4xl text-[#181716] mt-2 mb-6">
              The people<br />
              behind your<br />
              future space.
            </h3>
            <button 
              onClick={onOpenProjectModal}
              className="text-xs font-semibold tracking-[0.2em] text-[#181716] uppercase pb-1 border-b border-[#181716] hover:text-[#9E6945] hover:border-[#9E6945] transition-colors flex items-center gap-3 group"
            >
              <span>VIEW ALL TEAM</span>
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </div>

          {/* 5 Team Member 3D Tilt Color Cards Grid */}
          <div className="lg:col-span-9 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4 sm:gap-6">
            {team.map((member) => (
              <TiltCard3D
                key={member.name}
                intensity={18}
                className="cursor-pointer h-full"
              >
                <div className="bg-[#E5DFD6]/60 border border-[#D6CEC2] p-3 flex flex-col group shadow-sm hover:shadow-xl transition-all h-full">
                  <div className={`w-full h-48 bg-gradient-to-br ${member.color} p-4 flex flex-col justify-between overflow-hidden mb-3 border border-[#C8BFB2] relative`}>
                    {/* Floating Color Badge */}
                    <div className="px-2 py-0.5 bg-[#ECE6DE]/90 backdrop-blur-sm border border-white/40 text-[8px] font-bold tracking-widest uppercase text-[#9E6945] self-start">
                      {member.badge}
                    </div>

                    <div className="text-center my-auto">
                      <span className="font-serif text-3xl text-[#ECE6DE]/80 group-hover:text-white group-hover:scale-110 transition-transform block">
                        {member.initials}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[8px] font-mono text-[#ECE6DE]/50">
                      <span>DIR. ID</span>
                      <UserCheck className="w-3 h-3 text-[#9E6945]" />
                    </div>
                  </div>

                  <h4 className="text-xs font-bold tracking-[0.15em] text-[#181716] uppercase">
                    {member.name}
                  </h4>
                  <p className="text-[10px] tracking-wider text-[#5A5751] uppercase mt-1">
                    {member.role}
                  </p>
                </div>
              </TiltCard3D>
            ))}
          </div>

        </div>
      </div>

    </section>
  );
};
