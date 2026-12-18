import React from 'react';
import { motion } from 'framer-motion';
import { Plane, Compass } from 'lucide-react';
import LuxuryButton from '../common/LuxuryButton';
import { COMPANY } from '../../data/company';
import heroHomeImg from '../../assets/images/hero-home.jpg';

export default function HeroSection() {
  return (
    <section className="relative bg-[#081C35] text-white overflow-hidden pt-12 pb-24 lg:pt-20 lg:pb-36">
      {/* Subtle grain & background accents */}
      <div className="absolute inset-0 bg-grain opacity-50 pointer-events-none" />
      <div className="absolute -top-32 -right-32 w-[500px] h-[500px] rounded-full bg-[#173B57]/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content */}
          <div className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-3"
            >
              <span className="h-[1px] w-10 bg-[#C9A66B]" />
              <span className="font-display text-xs uppercase tracking-[0.28em] text-[#C9A66B] font-semibold">
                Your Journey Beyond Borders
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 0.1 }}
              className="font-serif text-5xl sm:text-6xl lg:text-[4.5rem] leading-[1.05] font-medium tracking-tight"
            >
              Your Dreams Have <br />
              <span className="italic text-[#C9A66B] font-normal">No Borders.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="font-serif text-2xl sm:text-3xl text-[#E8D5AF]"
            >
              Let&apos;s Take You Global.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-xl"
            >
              With {COMPANY.experienceYears} years of experience, SR Global Visas &amp; Immigrations provides personalized guidance for student visas, visit visas and work visas, helping you take the next step towards your international aspirations.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="pt-2 flex flex-wrap items-center gap-4"
            >
              <LuxuryButton to="/book-consultation" variant="gold">
                Book Your Consultation
              </LuxuryButton>
              <LuxuryButton to="/services" variant="outlineLight">
                Explore Our Services
              </LuxuryButton>
            </motion.div>
          </div>

          {/* Right Artistic Composition */}
          <div className="lg:col-span-5 relative flex justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative w-full max-w-md"
            >
              {/* Arch-shaped editorial frame */}
              <div className="relative rounded-t-full overflow-hidden border border-[#C9A66B]/40 aspect-[4/5] shadow-2xl">
                <img
                  src={heroHomeImg}
                  alt="International travel and aviation"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#081C35]/80 via-transparent to-transparent" />
              </div>

              {/* Floating 9 Years Experience Badge */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, delay: 0.55 }}
                className="absolute -bottom-5 -left-4 sm:-left-8 bg-[#F8F5EE] text-[#081C35] px-6 py-4 rounded-sm shadow-xl border border-[#C9A66B]/40"
              >
                <div className="flex items-center gap-3">
                  <Compass className="w-7 h-7 text-[#C9A66B]" />
                  <div>
                    <p className="font-serif text-3xl font-semibold leading-none">
                      {COMPANY.experienceYears} Years
                    </p>
                    <p className="font-display text-[11px] uppercase tracking-widest text-[#64748B] mt-1">
                      Of Experience
                    </p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Flight Path */}
              <div className="hidden sm:flex items-center gap-2 absolute top-8 -right-6 bg-[#173B57]/90 backdrop-blur-md border border-[#C9A66B]/40 px-4 py-2 rounded-full text-xs font-display tracking-wider text-[#E8D5AF]">
                <Plane className="w-3.5 h-3.5 text-[#C9A66B]" />
                <span>Hyderabad &rarr; Global</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
