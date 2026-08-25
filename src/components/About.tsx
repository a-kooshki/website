'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn, isInViewport } from '@/lib/utils';
import { Mountain, ArrowRight, Target, Factory, Globe, Package } from 'lucide-react'
import Link from 'next/link';
import { useState } from 'react';

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const processSteps = [
    { icon: Mountain, title: 'Quarry', description: 'Direct from our own quarries' },
    { icon: Target, title: 'Extraction', description: 'Precision block extraction' },
    { icon: Factory, title: 'Processing', description: 'State-of-the-art facilities' },
    { icon: Package, title: 'Quality Control', description: 'Rigorous inspection standards' },
    { icon: Globe, title: 'Export', description: 'Global distribution network' },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-stone-50/5"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-stone-400 text-sm tracking-widest uppercase mb-6 block">
            About Us
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            FROM EARTH TO
            <br />
            <span className="text-stone-200">ARCHITECTURE.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto">
            We transform natural stone from raw blocks to architectural masterpieces,
            maintaining uncompromising quality at every stage.
          </p>
        </motion.div>

        {/* Process Flow Visualization */}
        <div className="relative mb-20">
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-stone-400/30 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 relative">
            {processSteps.map((step, index) => (
              <motion.div
                key={step.title}
                className={cn(
                  'flex flex-col items-center text-center group',
                  index === 0 ? 'lg:items-start lg:text-left' : '',
                  index === processSteps.length - 1 ? 'lg:items-end lg:text-right' : ''
                )}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              >
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center group-hover:bg-stone-100/10 transition-colors duration-300">
                    <step.icon className="w-8 h-8 text-stone-300 group-hover:text-stone-100 transition-colors" />
                  </div>
                  <div className="absolute -top-2 -left-2 w-4 h-4 bg-stone-100 rounded-full" />
                  <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-stone-100 rounded-full" />
                </div>
                <h3 className="text-xl font-semibold text-stone-100 mb-2">
                  {step.title}
                </h3>
                <p className="text-stone-400 text-sm">{step.description}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Company Description */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-stone-100">
              A Legacy of Stone Craftsmanship
            </h3>
            <p className="text-stone-300 leading-relaxed">
              With over 25 years of experience, we have established ourselves as a
              leading global supplier of premium natural stone. Our journey began
              with a passion for stone and a commitment to quality that continues
              to drive us today.
            </p>
            <p className="text-stone-300 leading-relaxed">
              From our own quarries to our state-of-the-art processing facilities,
              we control every aspect of production to ensure the highest standards
              of quality, consistency, and sustainability.
            </p>
            <Link
              href="/about"
              className="inline-flex items-center text-stone-100 hover:text-stone-200 transition-colors duration-300 group"
            >
              <span className="tracking-wider uppercase text-sm font-medium">Learn More</span>
              <motion.span
                className="ml-3"
                whileHover={{ x: 5 }}
              >
                →
              </motion.span>
            </Link>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Placeholder for company image */}
            <div className="aspect-video bg-gradient-to-br from-stone-700 to-stone-800 rounded-2xl overflow-hidden">
              <div
                className="w-full h-full"
                style={{
                  backgroundImage: 'url("/images/company/quarry-overview.jpg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            <div className="absolute bottom-6 left-6 right-6">
              <p className="text-stone-100 text-lg font-medium">
                Our Quarry Operations
              </p>
              <p className="text-stone-300 text-sm">
                250+ hectares of premium stone reserves
              </p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
