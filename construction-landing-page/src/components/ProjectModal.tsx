import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ArrowRight, ShieldCheck } from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialProject?: string | null;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({
  isOpen,
  onClose,
  initialProject,
}) => {
  const [step, setStep] = useState(1);
  const [projectType, setProjectType] = useState('Residential Luxury Villa');
  const [scale, setScale] = useState('3,500 - 6,000 sq.ft.');
  const [location, setLocation] = useState('Chennai / South India');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    confetti({
      particleCount: 80,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#9E6945', '#181716', '#ECE6DE'],
    });
  };

  const resetForm = () => {
    setSubmitted(false);
    setStep(1);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.94, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.94, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            className="bg-[#ECE6DE] text-[#181716] w-full max-w-2xl border border-white/40 shadow-2xl overflow-hidden relative my-auto"
          >
            {/* Modal Header */}
            <div className="bg-[#141413] text-[#ECE6DE] p-6 sm:p-8 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-sans font-bold tracking-[0.25em] text-[#9E6945] uppercase">
                  STRUCTORA CONSULTATION
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#ECE6DE] mt-1">
                  {initialProject && initialProject !== 'PROJECT 024'
                    ? `Inquire: ${initialProject}`
                    : 'Start Your Architectural Project'}
                </h3>
              </div>
              <button
                onClick={onClose}
                className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Body */}
            <div className="p-6 sm:p-8">
              {!submitted ? (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {step === 1 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-5"
                    >
                      <div>
                        <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-2">
                          Project Scope & Typology
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                          {[
                            'Residential Luxury Villa',
                            'Commercial HQ / Workspace',
                            'Renovation & Adaptive Reuse',
                            'Master Planning & Estate',
                          ].map((t) => (
                            <button
                              type="button"
                              key={t}
                              onClick={() => setProjectType(t)}
                              className={`p-3 text-left border text-xs font-semibold uppercase tracking-wider transition-all ${
                                projectType === t
                                  ? 'border-[#9E6945] bg-[#9E6945]/10 text-[#181716] font-bold'
                                  : 'border-[#D6CEC2] bg-white/40 hover:bg-white/70 text-[#5A5751]'
                              }`}
                            >
                              {t}
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-2">
                            Estimated Built-up Area
                          </label>
                          <select
                            value={scale}
                            onChange={(e) => setScale(e.target.value)}
                            className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs uppercase tracking-wider focus:outline-none focus:border-[#9E6945]"
                          >
                            <option>Under 3,500 sq.ft.</option>
                            <option>3,500 - 6,000 sq.ft.</option>
                            <option>6,000 - 15,000 sq.ft.</option>
                            <option>Above 15,000 sq.ft.</option>
                          </select>
                        </div>

                        <div>
                          <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-2">
                            Project Location
                          </label>
                          <input
                            type="text"
                            placeholder="e.g. Chennai, Bangalore, Coimbatore"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs tracking-wider focus:outline-none focus:border-[#9E6945]"
                            required
                          />
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(2)}
                          className="w-full py-4 bg-[#141413] hover:bg-[#282725] text-white text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-colors"
                        >
                          <span>CONTINUE TO CONTACT DETAILS</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}

                  {step === 2 && (
                    <motion.div
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      className="space-y-4"
                    >
                      <div>
                        <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-1">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Rajesh Kumar"
                          className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs tracking-wider focus:outline-none focus:border-[#9E6945]"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-1">
                            Email Address *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="rajesh@domain.com"
                            className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs tracking-wider focus:outline-none focus:border-[#9E6945]"
                          />
                        </div>
                        <div>
                          <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-1">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 98765 43210"
                            className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs tracking-wider focus:outline-none focus:border-[#9E6945]"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="text-[11px] font-bold tracking-[0.18em] uppercase text-[#5A5751] block mb-1">
                          Project Notes or Site Brief (Optional)
                        </label>
                        <textarea
                          rows={3}
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Tell us about the site topography, architectural preferences, or key milestones..."
                          className="w-full p-3 bg-white/60 border border-[#D6CEC2] text-xs tracking-wider focus:outline-none focus:border-[#9E6945]"
                        />
                      </div>

                      <div className="flex gap-4 pt-2">
                        <button
                          type="button"
                          onClick={() => setStep(1)}
                          className="px-6 py-4 border border-[#181716] text-xs font-semibold tracking-[0.18em] uppercase hover:bg-black/5"
                        >
                          Back
                        </button>
                        <button
                          type="submit"
                          className="flex-1 py-4 bg-[#9E6945] hover:bg-[#BA8059] text-white text-xs font-semibold tracking-[0.2em] uppercase flex items-center justify-center gap-3 transition-colors shadow-lg"
                        >
                          <span>SUBMIT PROJECT BRIEF</span>
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </form>
              ) : (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-8 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-[#9E6945]/15 text-[#9E6945] flex items-center justify-center mx-auto mb-4">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h4 className="font-serif text-3xl text-[#181716]">Brief Received with Gratitude</h4>
                  <p className="text-xs sm:text-sm text-[#5A5751] max-w-md mx-auto leading-relaxed">
                    Thank you, <strong className="text-[#181716]">{name || 'Client'}</strong>. Our Principal Architect and Project Directors will review your brief for <strong className="text-[#181716]">{projectType}</strong> and reach out within 24 hours.
                  </p>
                  <div className="pt-6">
                    <button
                      onClick={resetForm}
                      className="px-8 py-3 bg-[#181716] text-white text-xs font-semibold tracking-[0.2em] uppercase hover:bg-black"
                    >
                      RETURN TO WEBSITE
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
