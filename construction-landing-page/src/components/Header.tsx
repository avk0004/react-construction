import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, X, Phone, Mail, MapPin } from 'lucide-react';

interface HeaderProps {
  onOpenProjectModal: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onOpenProjectModal }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { name: 'PROJECTS', href: '#projects' },
    { name: 'SERVICES', href: '#services' },
    { name: 'ABOUT', href: '#about' },
    { name: 'PROCESS', href: '#process' },
    { name: 'INSIGHTS', href: '#materials' },
  ];

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#ECE6DE]/95 backdrop-blur-md border-b border-[#D6CEC2]/60 transition-all duration-300">
        <div className="max-w-[1920px] mx-auto flex items-center justify-between pl-6 sm:pl-10 lg:pl-14 pr-0 h-20 sm:h-24">
          
          {/* Logo Brand */}
          <a href="#" className="flex items-center gap-3.5 group">
            {/* Geometric Architectural Icon */}
            <div className="w-9 h-9 border border-[#181716] flex items-center justify-center p-1 transition-transform duration-300 group-hover:scale-105">
              <div className="w-full h-full border border-[#181716] relative">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-[#181716]" />
              </div>
            </div>
            
            <div className="flex flex-col">
              <span className="font-sans font-bold text-lg tracking-[0.2em] text-[#181716] leading-none">
                STRUCTORA
              </span>
              <span className="text-[9px] tracking-[0.25em] text-[#5A5751] uppercase font-medium mt-1">
                BUILT TO LAST
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center gap-8 lg:gap-12">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[12px] font-semibold tracking-[0.18em] text-[#181716] hover:text-[#9E6945] transition-colors duration-200 relative group py-2"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-[1.5px] bg-[#9E6945] transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </nav>

          {/* Right Action: Black Button + Hamburger */}
          <div className="flex items-center h-full">
            {/* Start a project button */}
            <button
              onClick={onOpenProjectModal}
              className="h-20 sm:h-24 px-6 sm:px-10 bg-[#141413] hover:bg-[#252422] text-[#ECE6DE] text-xs font-semibold tracking-[0.2em] flex items-center gap-3 transition-colors duration-300 group"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-4 h-4 text-[#ECE6DE] transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>

            {/* Hamburger Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="h-20 sm:h-24 px-6 sm:px-8 border-l border-[#D6CEC2]/60 hover:bg-[#E2DAD0] flex items-center justify-center transition-colors duration-200"
              aria-label="Toggle navigation menu"
            >
              <div className="flex flex-col gap-1.5 w-6">
                <span className="h-[1.5px] w-6 bg-[#181716] transition-all" />
                <span className="h-[1.5px] w-6 bg-[#181716] transition-all" />
                <span className="h-[1.5px] w-4 bg-[#181716] transition-all" />
              </div>
            </button>
          </div>

        </div>
      </header>

      {/* Full-Screen Architectural Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: '100%' }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed inset-0 z-50 bg-[#141413] text-[#ECE6DE] flex flex-col justify-between p-8 sm:p-14 lg:p-20 overflow-y-auto"
          >
            <div className="flex items-center justify-between border-b border-white/15 pb-8">
              <div className="flex items-center gap-3.5">
                <div className="w-9 h-9 border border-[#ECE6DE] flex items-center justify-center p-1">
                  <div className="w-full h-full border border-[#ECE6DE] relative">
                    <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-[#ECE6DE]" />
                  </div>
                </div>
                <span className="font-sans font-bold text-lg tracking-[0.2em] text-[#ECE6DE]">
                  STRUCTORA
                </span>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors"
              >
                <X className="w-6 h-6 text-[#ECE6DE]" />
              </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 my-auto py-12">
              <nav className="flex flex-col gap-6 sm:gap-8">
                {navLinks.map((link, idx) => (
                  <a
                    key={link.name}
                    href={link.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className="font-serif text-3xl sm:text-5xl text-[#ECE6DE]/80 hover:text-white hover:translate-x-3 transition-all duration-300 flex items-center gap-4 group"
                  >
                    <span className="text-xs sm:text-sm font-sans text-[#9E6945] tracking-widest font-normal">
                      0{idx + 1}
                    </span>
                    <span>{link.name}</span>
                  </a>
                ))}
              </nav>

              <div className="flex flex-col justify-center space-y-6 text-sm text-[#ECE6DE]/70 font-sans border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-12">
                <p className="text-base text-white font-medium">Headquarters & Design Studio</p>
                <p className="flex items-center gap-3">
                  <MapPin className="w-4 h-4 text-[#9E6945]" />
                  Boat Club Road, R.A. Puram, Chennai, Tamil Nadu
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-4 h-4 text-[#9E6945]" />
                  inquiries@structora-build.com
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="w-4 h-4 text-[#9E6945]" />
                  +91 (044) 4892 0100
                </p>

                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenProjectModal();
                  }}
                  className="mt-6 px-8 py-4 bg-[#9E6945] hover:bg-[#BA8059] text-white tracking-[0.2em] text-xs font-semibold uppercase flex items-center justify-between w-full max-w-xs transition-colors"
                >
                  <span>REQUEST CONSULTATION</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="text-xs tracking-widest text-[#ECE6DE]/50 uppercase flex justify-between border-t border-white/10 pt-6">
              <span>© {new Date().getFullYear()} STRUCTORA ALL RIGHTS RESERVED</span>
              <span>ARCHITECTURE • ENGINEERING • CONSTRUCTION</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
