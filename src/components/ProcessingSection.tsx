'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { processSteps } from '@/data/process';
import { cn } from '@/lib/utils';
import { Settings, Scissors, Layers, Sparkles, Crop, CheckCircle, Package, PlayCircle } from 'lucide-react';

export default function ProcessingSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const icons = [Settings, Scissors, Layers, Sparkles, Crop, CheckCircle, Package, Settings];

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
            Processing & Technology
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            PRECISION AT
            <br />
            <span className="text-stone-200">EVERY STAGE.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto">
            From raw blocks to finished products, our state-of-the-art processing
            facilities transform natural stone with unmatched precision.
          </p>
        </motion.div>

        {/* Process Steps Timeline */}
        <div className="relative mb-20">
          {/* Central timeline line */}
          <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-stone-400/30 to-transparent" />
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
            {processSteps.slice(0, 4).map((step, index) => {
              const Icon = icons[index];
              return (
                <motion.div
                  key={step.id}
                  className={cn(
                    'flex flex-col items-center text-center group',
                    index % 2 === 0 ? 'md:items-start md:text-left' : 'md:items-end md:text-right'
                  )}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center group-hover:bg-stone-100/10 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-stone-300 group-hover:text-stone-100 transition-colors" />
                    </div>
                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-stone-100 rounded-full" />
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-stone-100 rounded-full" />
                  </div>
                  <h3 className="text-xl font-semibold text-stone-100 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-stone-400 text-sm">{step.description}</p>
                </motion.div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative mt-16">
            {processSteps.slice(4).map((step, index) => {
              const Icon = icons[index + 4];
              return (
                <motion.div
                  key={step.id}
                  className={cn(
                    'flex flex-col items-center text-center group',
                    index % 2 === 0 ? 'md:items-start md:text-left' : 'md:items-end md:text-right'
                  )}
                  initial={{ opacity: 0, y: 30 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.8, delay: 0.4 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="relative mb-6">
                    <div className="w-16 h-16 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center group-hover:bg-stone-100/10 transition-colors duration-300">
                      <Icon className="w-8 h-8 text-stone-300 group-hover:text-stone-100 transition-colors" />
                    </div>
                    <div className="absolute -top-2 -left-2 w-4 h-4 bg-stone-100 rounded-full" />
                    <div className="absolute -bottom-2 -right-2 w-4 h-4 bg-stone-100 rounded-full" />
                  </div>
                  <h3 className="text-xl font-semibold text-stone-100 mb-2">
                    {step.title}
                  </h3>
                  <p className="text-stone-400 text-sm">{step.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Technology Highlights */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="space-y-6">
            <h3 className="text-2xl md:text-3xl font-semibold text-stone-100">
              Advanced Manufacturing
            </h3>
            <p className="text-stone-300 leading-relaxed">
              Our processing facilities are equipped with the latest technology from
              Italy and Germany, ensuring precision, efficiency, and consistency
              in every piece we produce.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-stone-700/50">
              {[
                { title: '15+', subtitle: 'CNC Machines' },
                { title: '50,000 m²', subtitle: 'Monthly Layers Capacity' },
                { title: '200,000 m²', subtitle: 'Monthly Tile Capacity' },
                { title: '0.1mm', subtitle: 'Precision Tolerance' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="w-12 h-12 rounded-lg bg-stone-800/50 border border-stone-600/30 flex items-center justify-center">
                    <Settings className="w-6 h-6 text-stone-300" />
                  </div>
                  <div>
                    <p className="text-stone-100 font-semibold">{feature.title}</p>
                    <p className="text-stone-400 text-sm">{feature.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Processing Facility Image */}
            <div className="aspect-video rounded-2xl overflow-hidden">
              <div
                className="w-full h-full bg-gradient-to-br from-stone-700 to-stone-800"
                style={{
                  backgroundImage: 'url("/images/processing/facility.jpg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Video Play Button */}
            <motion.button
              className="absolute bottom-6 left-6 flex items-center space-x-3 bg-black/50 backdrop-blur-sm px-6 py-3 rounded-full text-stone-100 hover:bg-black/70 transition-colors duration-300 group"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <PlayCircle className="w-6 h-6" />
              <span className="text-sm tracking-wider uppercase">Watch Process</span>
            </motion.button>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
