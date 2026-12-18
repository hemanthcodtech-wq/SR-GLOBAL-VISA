import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import logo from '../../assets/logo.png';
import { COMPANY } from '../../data/company';

export default function SplashScreen({ onComplete }) {
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return false;
    return !sessionStorage.getItem('sr_splash_shown');
  });

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    sessionStorage.setItem('sr_splash_shown', 'true');
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, 1800);

    return () => clearTimeout(timer);
  }, [visible, onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.7, ease: [0.77, 0, 0.175, 1] }}
          className="fixed inset-0 z-[100] bg-[#081C35] flex flex-col items-center justify-center px-6 overflow-hidden"
        >
          {/* Thin champagne-gold horizontal line */}
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="w-48 h-[1px] bg-[#C9A66B]/60 mb-8 origin-center"
          />

          {/* Globe + Flight Path + Logo */}
          <div className="relative flex items-center justify-center mb-6">
            <svg
              className="w-36 h-36 text-[#C9A66B]/40"
              viewBox="0 0 120 120"
              fill="none"
            >
              <motion.circle
                cx="60"
                cy="60"
                r="52"
                stroke="currentColor"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.9, ease: 'easeInOut' }}
              />
              <motion.ellipse
                cx="60"
                cy="60"
                rx="26"
                ry="52"
                stroke="currentColor"
                strokeWidth="0.75"
                strokeDasharray="4 4"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.15 }}
              />
              <motion.path
                d="M12 72 Q60 22 108 48"
                stroke="#C9A66B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 1, delay: 0.25 }}
              />
            </svg>

            <motion.div
              initial={{ opacity: 0, scale: 0.85 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.35 }}
              className="absolute bg-white/95 p-2.5 rounded-full shadow-lg"
            >
              <img
                src={logo}
                alt={COMPANY.name}
                className="w-16 h-16 object-contain"
              />
            </motion.div>
          </div>

          <motion.h1
            initial={{ opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '0.16em' }}
            transition={{ duration: 0.7, delay: 0.45 }}
            className="font-display text-white text-sm sm:text-base uppercase font-semibold text-center"
          >
            {COMPANY.name}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.75 }}
            className="mt-2 font-serif italic text-[#F3E2BA] font-medium text-xl sm:text-2xl text-center"
          >
            {COMPANY.tagline}
          </motion.p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
