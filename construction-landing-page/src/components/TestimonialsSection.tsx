import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight, ShieldCheck, Award, Quote } from 'lucide-react';
import img4 from '../../Assets/4.png';

export const TestimonialsSection: React.FC = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const testimonials = [
    {
      id: 1,
      quote:
        'From the first sketch to the final handover, the team was thoughtful, transparent and exceptionally professional. Our home is everything we imagined and more.',
      author: 'PRIVATE RESIDENCE CLIENT',
      project: 'The Courtyard House',
      location: 'Chennai, India',
      type: 'Residential',
      area: '3,800 sq.ft.',
      year: '2026',
    },
    {
      id: 2,
      quote:
        'The structural clarity and attention to tactile materials set Structora apart. They executed our 40,000 sq.ft commercial headquarters ahead of schedule with remarkable finesse.',
      author: 'AXIS VENTURES MANAGING DIRECTOR',
      project: 'Axis Commercial Headquarters',
      location: 'Bangalore, India',
      type: 'Commercial',
      area: '42,000 sq.ft.',
      year: '2025',
    },
    {
      id: 3,
      quote:
        'Restoring a 120-year-old heritage villa required delicate structural sensitivity. Structora preserved the historic stone while integrating cutting-edge climate control.',
      author: 'HERITAGE TRUST LEAD',
      project: 'Heritage Revive',
      location: 'Puducherry, India',
      type: 'Renovation',
      area: '5,600 sq.ft.',
      year: '2026',
    },
  ];

  const handlePrev = () => {
    setCurrentSlide((prev) => (prev === 0 ? testimonials.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentSlide((prev) => (prev === testimonials.length - 1 ? 0 : prev + 1));
  };

  const active = testimonials[currentSlide];

  return (
    <section className="w-full bg-[#ECE6DE] border-b border-[#D6CEC2]">
      
      {/* 08 TESTIMONIALS */}
      <div className="grid grid-cols-1 lg:grid-cols-12 max-w-[1920px] mx-auto min-h-[580px]">
        
        {/* Left Column Content */}
        <div className="lg:col-span-5 flex flex-col justify-between pl-6 sm:pl-10 lg:pl-16 pr-6 sm:pr-10 lg:pr-12 pt-12 pb-12">
          
          <div>
            <div className="flex items-start gap-6 sm:gap-8">
              <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
                08
              </span>
              <div className="relative flex flex-col items-center">
                <div className="w-[1px] h-20 bg-[#5A5751]/40" />
                <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
              </div>
              <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#181716] uppercase font-semibold">
                TESTIMONIALS
              </div>
            </div>

            <div className="mt-8 max-w-xl">
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#181716]">
                Built on trust.<br />
                Defined by <span className="italic text-[#9E6945] font-serif">experience.</span>
              </h2>

              <p className="mt-6 text-sm sm:text-base text-[#4A4742] leading-relaxed max-w-md">
                Relationships that go beyond construction.<br />
                Lasting spaces. Lasting trust.
              </p>
            </div>
          </div>

          {/* Testimonial Quote Body */}
          <div className="my-8">
            <span className="font-serif text-6xl text-[#181716] leading-none block -mb-4">“</span>
            
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -15 }}
                transition={{ duration: 0.5 }}
              >
                <blockquote className="font-serif text-2xl sm:text-3xl text-[#181716] leading-snug">
                  {active.quote}
                </blockquote>

                <div className="mt-6 flex items-center gap-3">
                  <div className="w-6 h-[1px] bg-[#181716]/40" />
                  <span className="text-xs font-bold tracking-[0.2em] text-[#5A5751] uppercase">
                    {active.author}
                  </span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Slider Pagination Controls */}
          <div className="flex items-center gap-4 pt-4">
            <button
              onClick={handlePrev}
              className="w-11 h-11 border border-[#181716]/40 hover:bg-[#181716] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Previous testimonial"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <button
              onClick={handleNext}
              className="w-11 h-11 border border-[#181716]/40 hover:bg-[#181716] hover:text-white flex items-center justify-center transition-colors"
              aria-label="Next testimonial"
            >
              <ArrowRight className="w-4 h-4" />
            </button>

            <span className="text-xs font-sans tracking-widest text-[#5A5751] ml-4">
              0{currentSlide + 1} / 0{testimonials.length}
            </span>
          </div>

        </div>

        {/* Right Column: Architectural Visual Panel & Project Metadata Table */}
        <div className="lg:col-span-7 relative flex flex-col justify-between overflow-hidden border-t lg:border-t-0 lg:border-l border-[#D6CEC2] min-h-[460px] p-8 sm:p-12 group">
          {/* Background Image with Zoom on Hover */}
          <div 
            className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-out group-hover:scale-105 z-0"
            style={{ backgroundImage: `url(${img4})` }}
          />
          <div className="absolute inset-0 bg-black/50 z-0 pointer-events-none" />

          {/* Top Floating Badge Color Card */}
          <div className="relative z-10 flex justify-between items-start">
            <div className="px-4 py-2.5 bg-[#ECE6DE]/90 backdrop-blur-md border border-white/50 shadow flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#9E6945]" />
              <span className="text-[10px] font-sans font-bold tracking-[0.2em] text-[#181716] uppercase">
                CLIENT TESTIMONIAL VERIFIED
              </span>
            </div>

            <Quote className="w-8 h-8 text-[#ECE6DE] opacity-80" />
          </div>

          {/* Center Graphic */}
          <div className="relative z-10 my-auto py-8 text-center max-w-sm mx-auto">
            <div className="w-12 h-12 rounded-full border border-[#9E6945]/40 flex items-center justify-center mx-auto mb-3 bg-[#9E6945]/10">
              <Award className="w-6 h-6 text-[#9E6945]" />
            </div>
            <h4 className="font-serif text-2xl sm:text-3xl text-[#ECE6DE] mb-2">
              {active.project}
            </h4>
            <p className="text-xs text-[#ECE6DE]/70 leading-relaxed">
              Delivered with zero-defect quality score and comprehensive 10-year structural warranty.
            </p>
          </div>

          {/* Project Metadata Color Card Table at Bottom */}
          <div className="w-full bg-[#ECE6DE]/95 backdrop-blur-md border border-white/40 p-6 sm:p-8 relative z-10 shadow-lg">
            <div className="grid grid-cols-2 sm:grid-cols-5 gap-4 text-xs font-sans">
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9E6945] uppercase block mb-1">PROJECT</span>
                <span className="font-bold text-[#181716]">{active.project}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9E6945] uppercase block mb-1">LOCATION</span>
                <span className="font-medium text-[#181716]">{active.location}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9E6945] uppercase block mb-1">TYPE</span>
                <span className="font-medium text-[#181716]">{active.type}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9E6945] uppercase block mb-1">AREA</span>
                <span className="font-medium text-[#181716]">{active.area}</span>
              </div>
              <div>
                <span className="text-[10px] font-bold tracking-[0.2em] text-[#9E6945] uppercase block mb-1">YEAR</span>
                <span className="font-medium text-[#181716]">{active.year}</span>
              </div>
            </div>
          </div>

        </div>

      </div>

    </section>
  );
};
