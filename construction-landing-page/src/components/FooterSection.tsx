import React from 'react';
import { ArrowRight, MessageSquare, Mail, Phone } from 'lucide-react';

interface FooterProps {
  onOpenProjectModal: () => void;
}

export const FooterSection: React.FC<FooterProps> = ({ onOpenProjectModal }) => {
  return (
    <footer className="w-full bg-[#141413] text-[#ECE6DE]">
      
      {/* 09 LET'S BUILD SOMETHING (Black Hero Banner) */}
      <div className="border-b border-white/10 py-16 lg:py-24 px-6 sm:px-10 lg:px-16">
        <div className="max-w-[1920px] mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Headline */}
          <div className="lg:col-span-5 flex items-start gap-6 sm:gap-8">
            <span className="text-xs sm:text-sm font-sans font-medium tracking-widest text-[#9E6945]">
              09
            </span>
            <div className="relative flex flex-col items-center">
              <div className="w-[1px] h-20 bg-white/20" />
              <div className="w-1.5 h-1.5 rounded-full bg-[#9E6945] -translate-x-[2.25px] mt-1.5" />
            </div>

            <div>
              <div className="text-[11px] sm:text-xs font-sans tracking-[0.25em] text-[#ECE6DE]/70 uppercase font-semibold mb-3">
                LET'S BUILD SOMETHING
              </div>
              <h2 className="font-serif text-4xl sm:text-6xl lg:text-[4.6rem] leading-[1.02] tracking-[-0.02em] text-[#ECE6DE]">
                Have a project<br />
                in mind?
              </h2>
            </div>
          </div>

          {/* Middle Prompt & Button */}
          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10 space-y-6">
            <p className="text-sm text-[#ECE6DE]/80 leading-relaxed max-w-sm">
              Whether it's a new build, renovation or commercial space — we'd love to hear about it.
            </p>

            <button
              onClick={onOpenProjectModal}
              className="px-8 py-4 bg-[#ECE6DE] hover:bg-white text-[#141413] text-xs font-semibold tracking-[0.2em] flex items-center gap-4 transition-all duration-300 group"
            >
              <span>START A PROJECT</span>
              <ArrowRight className="w-4 h-4 text-[#141413] transition-transform duration-300 group-hover:translate-x-1.5" />
            </button>
          </div>

          {/* Right Direct Channels */}
          <div className="lg:col-span-3 border-t lg:border-t-0 lg:border-l border-white/15 pt-8 lg:pt-0 lg:pl-10 space-y-4">
            <span className="text-[11px] font-sans tracking-[0.25em] text-[#ECE6DE]/60 uppercase font-semibold block mb-4">
              OR CONNECT DIRECTLY
            </span>

            <a
              href="https://wa.me/911234567890"
              target="_blank"
              rel="noreferrer"
              className="flex items-center gap-3.5 text-xs tracking-wider text-[#ECE6DE]/90 hover:text-[#9E6945] transition-colors py-1 group"
            >
              <MessageSquare className="w-4 h-4 text-[#9E6945]" />
              <span>WHATSAPP</span>
            </a>

            <a
              href="mailto:info@yourcompany.com"
              className="flex items-center gap-3.5 text-xs tracking-wider text-[#ECE6DE]/90 hover:text-[#9E6945] transition-colors py-1 group"
            >
              <Mail className="w-4 h-4 text-[#9E6945]" />
              <span>EMAIL US</span>
            </a>

            <a
              href="tel:+911234567890"
              className="flex items-center gap-3.5 text-xs tracking-wider text-[#ECE6DE]/90 hover:text-[#9E6945] transition-colors py-1 group"
            >
              <Phone className="w-4 h-4 text-[#9E6945]" />
              <span>+91 12345 67890</span>
            </a>
          </div>

        </div>
      </div>

      {/* LOWER FOOTER SITEMAP & BRAND */}
      <div className="py-16 px-6 sm:px-10 lg:px-16 max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Logo & Tagline */}
          <div className="lg:col-span-3 flex items-start gap-4">
            <div className="w-9 h-9 border border-[#ECE6DE] flex items-center justify-center p-1 shrink-0">
              <div className="w-full h-full border border-[#ECE6DE] relative">
                <div className="absolute right-0 top-0 bottom-0 w-1/3 border-l border-[#ECE6DE]" />
              </div>
            </div>
            <div>
              <span className="font-sans font-bold text-sm tracking-[0.2em] text-[#ECE6DE] block">
                BUILDING SPACES.
              </span>
              <span className="text-[11px] tracking-[0.18em] text-[#ECE6DE]/60 uppercase font-medium">
                CREATING LEGACIES.
              </span>
            </div>
          </div>

          {/* Company Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#ECE6DE] uppercase mb-4">
              COMPANY
            </div>
            {['About Us', 'Our Process', 'Careers', 'News & Insights'].map((item) => (
              <a key={item} href="#about" className="block text-xs text-[#ECE6DE]/70 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Services Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#ECE6DE] uppercase mb-4">
              SERVICES
            </div>
            {['Residential', 'Commercial', 'Renovation', 'Architecture + Planning'].map((item) => (
              <a key={item} href="#services" className="block text-xs text-[#ECE6DE]/70 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Projects Links */}
          <div className="lg:col-span-2 space-y-3">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#ECE6DE] uppercase mb-4">
              PROJECTS
            </div>
            {['All Projects', 'Residential', 'Commercial', 'Hospitality'].map((item) => (
              <a key={item} href="#projects" className="block text-xs text-[#ECE6DE]/70 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Resources Links */}
          <div className="lg:col-span-1 space-y-3">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#ECE6DE] uppercase mb-4">
              RESOURCES
            </div>
            {['Blog', 'FAQs', 'Sustainability', 'Materials'].map((item) => (
              <a key={item} href="#materials" className="block text-xs text-[#ECE6DE]/70 hover:text-white transition-colors">
                {item}
              </a>
            ))}
          </div>

          {/* Contact Details & Socials */}
          <div className="lg:col-span-2 space-y-3 border-t md:border-t-0 md:border-l border-white/10 pt-6 md:pt-0 md:pl-6">
            <div className="text-[11px] font-bold tracking-[0.2em] text-[#ECE6DE] uppercase mb-4">
              CONTACT
            </div>
            <p className="text-xs text-[#ECE6DE]/70">Chennai, India</p>
            <p className="text-xs text-[#ECE6DE]/70">info@yourcompany.com</p>
            <p className="text-xs text-[#ECE6DE]/70">+91 12345 67890</p>

            <div className="flex items-center gap-4 pt-4 text-[#ECE6DE]/70">
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs hover:border-[#9E6945] hover:text-[#9E6945] cursor-pointer transition-colors">
                IG
              </span>
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs hover:border-[#9E6945] hover:text-[#9E6945] cursor-pointer transition-colors">
                IN
              </span>
              <span className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-xs hover:border-[#9E6945] hover:text-[#9E6945] cursor-pointer transition-colors">
                PT
              </span>
            </div>
          </div>

        </div>

        {/* Copyright */}
        <div className="mt-16 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-xs text-[#ECE6DE]/50 tracking-wider">
          <p>© {new Date().getFullYear()} Structora Architecture & Construction. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-white transition-colors">Site Map</a>
          </div>
        </div>
      </div>

    </footer>
  );
};
