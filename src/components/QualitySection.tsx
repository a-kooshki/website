'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { cn } from '@/lib/utils';
import { CheckCircle, Shield, Microscope, Award, Ruler, Package } from 'lucide-react';

export default function QualitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const qualityFeatures = [
    {
      icon: Shield,
      title: 'Quality Control',
      description: 'Rigorous inspection at every stage of production to ensure the highest standards.',
    },
    {
      icon: Microscope,
      title: 'Material Testing',
      description: 'Comprehensive testing for strength, durability, and aesthetic consistency.',
    },
    {
      icon: Ruler,
      title: 'Precision Cutting',
      description: 'State-of-the-art CNC machinery ensures exact dimensions and perfect fits.',
    },
    {
      icon: Package,
      title: 'Professional Packaging',
      description: 'Secure packaging designed for international shipping and safe delivery.',
    },
    {
      icon: Award,
      title: 'Certifications',
      description: 'ISO 9001, CE Marking, and other international quality certifications.',
    },
    {
      icon: CheckCircle,
      title: 'Sustainability',
      description: 'Environmentally responsible quarrying and production practices.',
    },
  ];

  const certifications = [
    'ISO 9001:2015 Quality Management',
    'CE Marking',
    'ASTM Standards',
    'EN Standards',
    'Environmental Certifications',
    'Sustainability Certifications',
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
            Quality & Certification
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            COMMITTED TO
            <br />
            <span className="text-stone-200">EXCELLENCE.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto">
            Quality is not just a standard for us—it\'s our foundation. We maintain
            the highest quality control throughout our entire production chain.
          </p>
        </motion.div>

        {/* Quality Features Grid */}
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {qualityFeatures.map((feature, index) => (
            <motion.div
              key={feature.title}
              className="flex flex-col items-start space-y-4 p-6 rounded-2xl bg-stone-800/30 border border-stone-700/30 group"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              whileHover={{ y: -5 }}
            >
              <div className="w-14 h-14 rounded-xl bg-stone-800/50 border border-stone-600/30 flex items-center justify-center group-hover:bg-stone-100/10 transition-colors duration-300">
                <feature.icon className="w-7 h-7 text-stone-300 group-hover:text-stone-100 transition-colors" />
              </div>
              <h3 className="text-xl font-semibold text-stone-100">{feature.title}</h3>
              <p className="text-stone-400 text-sm">{feature.description}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quality Process */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-stone-100">
              Our Quality Process
            </h3>
            <p className="text-stone-300 leading-relaxed">
              Quality assurance begins at the quarry and continues through every
              stage of production, packaging, and delivery. Our dedicated quality
              control team ensures that every piece meets our exacting standards.
            </p>
            
            <div className="space-y-6 pt-8 border-t border-stone-700/50">
              {[
                {
                  step: '01',
                  title: 'Raw Block Inspection',
                  description: 'Every block is inspected for color consistency, structural integrity, and veining patterns.',
                },
                {
                  step: '02',
                  title: 'Processing Quality Control',
                  description: 'Continuous monitoring during cutting, polishing, and finishing to ensure precision.',
                },
                {
                  step: '03',
                  title: 'Final Inspection',
                  description: 'Comprehensive final check for dimensions, finish quality, and aesthetic consistency.',
                },
                {
                  step: '04',
                  title: 'Packaging Verification',
                  description: 'Ensuring proper protection and labeling for safe international shipping.',
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  className="flex space-x-6"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <span className="text-stone-400 text-lg font-mono">{item.step}</span>
                  <div>
                    <h4 className="text-stone-100 font-medium">{item.title}</h4>
                    <p className="text-stone-400 text-sm">{item.description}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Quality Control Image */}
            <div className="aspect-video rounded-2xl overflow-hidden">
              <div
                className="w-full h-full bg-gradient-to-br from-stone-700 to-stone-800"
                style={{
                  backgroundImage: 'url("/images/quality/inspection.jpg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </motion.div>
        </motion.div>

        {/* Certifications */}
        <motion.div
          className="text-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <h3 className="text-2xl font-semibold text-stone-100 mb-8">
            Certifications & Standards
          </h3>
          <div className="flex flex-wrap justify-center gap-4">
            {certifications.map((cert, index) => (
              <motion.div
                key={cert}
                className="px-6 py-3 border border-stone-600/30 rounded-full text-stone-300 text-sm"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.6, delay: 1 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.05, borderColor: 'rgba(245, 245, 240, 0.5)' }}
              >
                {cert}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
