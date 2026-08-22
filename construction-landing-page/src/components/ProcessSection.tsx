import React from 'react';
import { motion } from 'framer-motion';
import { Compass, PenTool, FileSpreadsheet, Hammer, Key } from 'lucide-react';
import img10 from '../../Assets/10.png';
import img11 from '../../Assets/11.png';
import img12 from '../../Assets/12.png';
import img13 from '../../Assets/13.png';
import img14 from '../../Assets/14.png';

export const ProcessSection: React.FC = () => {
  const steps = [
    {
      num: '01',
      title: 'UNDERSTAND THE VISION',
      phase: 'PHASE 01: DISCOVERY & SITE STUDY',
      desc: 'We start with conversations. Understanding your lifestyle, requirements, site potentials and constraints.',
      icon: Compass,
      color: 'from-[#2A2825] via-[#211F1E] to-[#181716]',
      accent: '#9E6945',
      imageOnLeft: true,
      image: img10,
    },
    {
      num: '02',
      title: 'SHAPE THE DESIGN',
      phase: 'PHASE 02: 3D SPATIAL MODELING',
      desc: 'Conceptual ideas take shape as we explore form, function, materials and spatial flow.',
      icon: PenTool,
      color: 'from-[#302C28] via-[#24211D] to-[#1A1816]',
      accent: '#BA8059',
      imageOnLeft: false,
      image: img11,
    },
    {
      num: '03',
      title: 'PLAN EVERY DETAIL',
      phase: 'PHASE 03: STRUCTURAL ENGINEERING',
      desc: 'We refine every detail—structure, services, materials and schedules—to ensure a smooth build.',
      icon: FileSpreadsheet,
      color: 'from-[#282624] via-[#1E1C1A] to-[#151413]',
      accent: '#9E6945',
      imageOnLeft: true,
      image: img12,
    },
    {
      num: '04',
      title: 'BUILD WITH PRECISION',
      phase: 'PHASE 04: ON-SITE EXECUTION',
      desc: 'Our experienced team executes the plan with craftsmanship, safety and strict quality checks.',
      icon: Hammer,
      color: 'from-[#342F2A] via-[#27231E] to-[#1B1917]',
      accent: '#C58F6B',
      imageOnLeft: false,
      image: img13,
    },
    {
      num: '05',
      title: 'DELIVER THE SPACE',
      phase: 'PHASE 05: TURNOVER & CERTIFICATION',
      desc: 'We complete every finishing detail, inspect thoroughly and hand over a space ready to be lived in.',
      icon: Key,
      color: 'from-[#262422] via-[#1C1B1A] to-[#131211]',
      accent: '#9E6945',
      imageOnLeft: true,
      image: img14,
    },
  ];

  return (
    <section id="process" className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2] py-16 lg:py-24">
      <div className="max-w-[1400px] mx-auto px-6 sm:px-10">
        
        {/* Section Header */}
        <div className="flex items-start gap-6 mb-16">
          <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
            05
          </span>
          <div className="relative flex flex-col items-center">
            <div className="w-[1px] h-16 bg-[#5A5751]/40" />
            <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
          </div>
          <div>
            <div className="text-[11px] font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold mb-2">
              OUR PROCESS
            </div>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#181716]">
              A disciplined journey from vision to reality.
            </h2>
          </div>
        </div>

        {/* 5 Alternating Process Color Rows */}
        <div className="space-y-6 sm:space-y-8">
          {steps.map((step, idx) => {
            const Icon = step.icon;
            return (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.7, delay: idx * 0.1 }}
                className="bg-[#E5DFD6]/60 border border-[#D6CEC2] overflow-hidden grid grid-cols-1 md:grid-cols-2 items-center group shadow-sm hover:shadow-md transition-shadow"
              >
                {/* Architectural Graphic Panel with background image */}
                <div 
                  className={`h-56 sm:h-64 lg:h-72 w-full p-8 flex flex-col justify-between relative overflow-hidden ${
                    step.imageOnLeft ? 'order-1 md:order-1' : 'order-1 md:order-2'
                  }`}
                >
                  {/* Background Image with Zoom on Hover */}
                  <div 
                    className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-out group-hover:scale-105 z-0"
                    style={{ backgroundImage: `url(${step.image})` }}
                  />
                  <div className="absolute inset-0 bg-black/45 z-0 pointer-events-none" />

                  <div className="relative z-10 flex justify-between items-start">
                    {/* Floating Process Color Card */}
                    <div className="px-3.5 py-1.5 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#9E6945]" />
                      <span className="text-[9px] font-bold tracking-widest text-[#181716] uppercase">
                        {step.phase}
                      </span>
                    </div>

                    <div className="w-10 h-10 border border-white/20 flex items-center justify-center bg-white/5">
                      <Icon className="w-5 h-5 text-[#ECE6DE]" />
                    </div>
                  </div>

                  <div className="relative z-10">
                    <div className="w-10 h-[2px] mb-3" style={{ backgroundColor: step.accent }} />
                    <span className="font-mono text-xs tracking-widest text-[#9E6945] uppercase">
                      STAGE 0{idx + 1} OF 05
                    </span>
                    <h4 className="font-serif text-2xl text-[#ECE6DE] mt-1">
                      {step.title}
                    </h4>
                  </div>
                </div>

                {/* Text Column */}
                <div 
                  className={`p-8 sm:p-12 lg:p-14 flex flex-col justify-center ${
                    step.imageOnLeft ? 'order-2 md:order-2' : 'order-2 md:order-1'
                  }`}
                >
                  <div className="flex items-center gap-4 mb-3">
                    <span className="font-serif text-2xl sm:text-3xl text-[#9E6945] font-normal">
                      {step.num}
                    </span>
                    <div className="w-8 h-[1px] bg-[#9E6945]/40" />
                  </div>

                  <h3 className="text-xs sm:text-sm font-bold tracking-[0.2em] text-[#181716] uppercase mb-4">
                    {step.title}
                  </h3>

                  <p className="text-xs text-[#5A5751] leading-relaxed">
                    {step.desc}
                  </p>
                </div>

              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
