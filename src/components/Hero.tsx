'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { cn } from '@/lib/utils';
import { ArrowDown, PlayCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image/Video Container */}
      <div className="absolute inset-0 z-0">
        {/* Placeholder for high-quality background image */}
        <div
          className="absolute inset-0 bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900"
          aria-label="Natural stone quarry background"
        />
        
        {/* Subtle stone texture overlay */}
        <div
          className="absolute inset-0 opacity-30"
          style={{
            backgroundImage: 'url("/textures/stone-dark.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        
        {/* Gradient overlays for depth */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/40" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 h-full max-w-7xl mx-auto px-6 flex flex-col justify-center items-start">
        {/* Main Headline */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-stone-100 leading-tight tracking-tight">
            STONE, SHAPED BY
            <br />
            <span className="text-stone-200">NATURE.</span> PERFECTED BY
            <br />
            <span className="text-stone-200">ENGINEERING.</span>
          </h1>
        </motion.div>

        {/* Supporting Text */}
        <motion.p
          className="text-xl md:text-2xl text-stone-300 mb-12 max-w-2xl"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          From the heart of the quarry to architectural projects around the world.
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Link
            href="/stones"
            className="inline-flex items-center justify-center px-8 py-4 bg-stone-100 text-black font-semibold text-lg tracking-wider uppercase hover:bg-stone-200 transition-all duration-300 magnetic group"
          >
            <span>Explore Our Stones</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </Link>
          
          <Link
            href="/processing"
            className="inline-flex items-center justify-center px-8 py-4 border border-stone-400/30 text-stone-100 font-semibold text-lg tracking-wider uppercase hover:bg-stone-100/10 hover:border-stone-400/50 transition-all duration-300 magnetic group"
          >
            <span>Our Capabilities</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 z-10"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="flex flex-col items-center space-y-4">
          <motion.span
            className="text-stone-400 text-sm tracking-widest uppercase"
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            Scroll to Explore
          </motion.span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="w-6 h-6 text-stone-400" />
          </motion.div>
        </div>
      </motion.div>

      {/* Video Play Button (Optional) */}
      <motion.button
        className="absolute bottom-10 right-10 z-10 flex items-center space-x-3 text-stone-300 hover:text-stone-100 transition-colors duration-300"
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.8, delay: 1.2, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <PlayCircle className="w-8 h-8" />
        <span className="text-sm tracking-wider uppercase hidden sm:inline">Watch Our Story</span>
      </motion.button>
    </section>
  );
}
