'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowLeft, Home } from 'lucide-react';

export default function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-stone-900 text-stone-100 px-6">
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("/textures/stone-dark.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
      </div>

      <div className="relative z-10 text-center max-w-2xl">
        {/* 404 Animation */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <motion.span
            className="text-8xl md:text-9xl font-bold text-stone-100/80 tracking-wider"
            animate={{
              textShadow: [
                '0 0 10px rgba(245, 245, 240, 0.3)',
                '0 0 20px rgba(245, 245, 240, 0.5)',
                '0 0 10px rgba(245, 245, 240, 0.3)',
              ],
            }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            404
          </motion.span>
        </motion.div>

        {/* Error Message */}
        <motion.h1
          className="text-3xl md:text-4xl font-semibold text-stone-100 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Page Not Found
        </motion.h1>

        <motion.p
          className="text-stone-400 text-lg mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          The page you are looking for might have been removed, had its name
          changed, or is temporarily unavailable.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 bg-stone-100 text-black font-semibold text-lg tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300 group"
          >
            <Home className="w-5 h-5 mr-3" />
            <span>Go to Home</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </Link>

          <Link
            href="/contact"
            className="inline-flex items-center justify-center px-8 py-4 border border-stone-400/30 text-stone-100 font-semibold text-lg tracking-wider uppercase hover:bg-stone-100/10 hover:border-stone-400/50 transition-colors duration-300 group"
          >
            <ArrowLeft className="w-5 h-5 mr-3" />
            <span>Contact Us</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </div>
  );
}
