import React from 'react';
import { motion } from 'framer-motion';

export default function HomeSection() {
  return (
    <section className="relative pt-20 sm:pt-24 pb-14 sm:pb-16 bg-[#0B1B2B] text-[#FAF8F5] overflow-hidden gpu-accelerated">
      {/* Background Starry texture */}
      <div className="absolute inset-0 opacity-15 pointer-events-none paper-texture-dark" />

      <div className="relative z-10 w-full text-center space-y-8 sm:space-y-10">
        
        {/* Top Header: 2-Row Welcome Line & Couple Name (Placed lower with generous spacing) */}
        <div className="px-6 space-y-3.5">
          {/* 2-Row Welcome Line */}
          <div className="space-y-1.5">
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-[12px] font-ticket font-semibold tracking-[0.38em] text-[#C6A767] uppercase leading-relaxed"
            >
              WELCOME TO THE
            </motion.h2>
            <motion.h2
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
              className="text-[11px] sm:text-[12px] font-ticket font-semibold tracking-[0.38em] text-[#FAF8F5]/90 uppercase leading-relaxed"
            >
              WEDDING CELEBRATION OF
            </motion.h2>
          </div>

          {/* Couple Name (Locked to 1 row on mobile screens) */}
          <div className="pt-2">
            <motion.h1
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="text-[20px] min-[360px]:text-[23px] min-[390px]:text-[26px] sm:text-4xl font-editorial tracking-[0.16em] sm:tracking-[0.24em] font-medium uppercase text-[#FAF8F5] drop-shadow-sm whitespace-nowrap"
            >
              AARAV &amp; MEERA
            </motion.h1>
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.34, ease: [0.22, 1, 0.36, 1] }}
              className="text-[9.5px] font-ticket tracking-[0.32em] uppercase text-[#C6A767]/90 mt-2 flex items-center justify-center space-x-2"
            >
              <motion.span
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.38, ease: [0.22, 1, 0.36, 1] }}
              >
                GOA, INDIA
              </motion.span>
              <motion.span
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: 0.42, ease: 'easeOut' }}
                className="text-[#FAF8F5]/40"
              >
                •
              </motion.span>
              <motion.span
                initial={{ opacity: 0, x: 8 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.45, ease: [0.22, 1, 0.36, 1] }}
              >
                21.06.2025
              </motion.span>
            </motion.div>
          </div>
        </div>

        {/* Full-Width Couple Image touching left & right border, blended top & bottom */}
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.42, ease: [0.22, 1, 0.36, 1] }}
          style={{
            transform: 'translate3d(0, 0, 0)',
            backfaceVisibility: 'hidden',
            willChange: 'transform, opacity'
          }}
          className="relative w-full overflow-hidden"
        >
          {/* Image Container with vertical blend masks */}
          <div
            className="relative w-full h-[360px] sm:h-[400px] bg-[#0B1B2B]"
            style={{
              maskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.85) 85%, transparent 100%)',
              WebkitMaskImage: 'linear-gradient(to bottom, transparent 0%, rgba(0,0,0,0.85) 15%, rgba(0,0,0,1) 30%, rgba(0,0,0,1) 70%, rgba(0,0,0,0.85) 85%, transparent 100%)'
            }}
          >
            <img
              src="/images/couple.jpg"
              alt="Aarav & Meera"
              className="w-full h-full object-cover object-center filter grayscale contrast-110 brightness-95"
            />

            {/* Top Blend Overlay */}
            <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0B1B2B] via-[#0B1B2B]/70 to-transparent pointer-events-none" />

            {/* Bottom Blend Overlay */}
            <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#0B1B2B] via-[#0B1B2B]/70 to-transparent pointer-events-none" />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
