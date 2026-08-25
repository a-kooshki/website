'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { AlertTriangle, Home, RefreshCw } from 'lucide-react';

export default function Error({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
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
        {/* Error Icon */}
        <motion.div
          className="mb-8"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="w-20 h-20 mx-auto rounded-full bg-red-500/20 border border-red-500/30 flex items-center justify-center">
            <AlertTriangle className="w-10 h-10 text-red-500" />
          </div>
        </motion.div>

        {/* Error Message */}
        <motion.h1
          className="text-3xl md:text-4xl font-semibold text-stone-100 mb-6"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          Something Went Wrong
        </motion.h1>

        <motion.p
          className="text-stone-400 text-lg mb-12"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          We apologize for the inconvenience. An unexpected error occurred while
          loading the page.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          className="flex flex-col sm:flex-row gap-4 justify-center"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <button
            onClick={() => reset()}
            className="inline-flex items-center justify-center px-8 py-4 bg-stone-100 text-black font-semibold text-lg tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300 group"
          >
            <RefreshCw className="w-5 h-5 mr-3" />
            <span>Try Again</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </button>

          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-4 border border-stone-400/30 text-stone-100 font-semibold text-lg tracking-wider uppercase hover:bg-stone-100/10 hover:border-stone-400/50 transition-colors duration-300 group"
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
        </motion.div>

        {/* Error Details (for debugging) */}
        {process.env.NODE_ENV === 'development' && (
          <motion.div
            className="mt-12 p-6 bg-black/50 border border-stone-700/30 rounded-xl text-left"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h3 className="text-stone-100 font-semibold mb-3">Error Details:</h3>
            <p className="text-stone-400 text-sm mb-2">
              <strong>Message:</strong> {error.message}
            </p>
            {error.digest && (
              <p className="text-stone-400 text-sm mb-2">
                <strong>Digest:</strong> {error.digest}
              </p>
            )}
            <p className="text-stone-500 text-xs">
              This information is only visible in development mode.
            </p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
