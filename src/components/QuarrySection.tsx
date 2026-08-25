'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { companyStatistics, quarryStatistics } from '@/data/statistics';
import { cn, animateValue } from '@/lib/utils';
import { Mountain, Ruler, Globe, Layers, Truck, Target } from 'lucide-react';

export default function QuarrySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [animatedStats, setAnimatedStats] = useState<Record<string, number>>({});
  const [hasAnimated, setHasAnimated] = useState(false);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      companyStatistics.forEach((stat) => {
        if (typeof stat.value === 'number') {
          animateValue(0, stat.value, 2000, (value) => {
            setAnimatedStats((prev) => ({
              ...prev,
              [stat.id]: Math.round(value),
            }));
          });
        }
      });
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  const statsToDisplay = companyStatistics.map((stat) => ({
    ...stat,
    value: animatedStats[stat.id] ?? (typeof stat.value === 'number' ? 0 : stat.value),
  }));

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: 'url("/images/quarry/quarry-panorama.jpg")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
            backgroundAttachment: 'fixed',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-black/60 via-transparent to-black/60" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-stone-400 text-sm tracking-widest uppercase mb-6 block">
            Our Quarry
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            WHERE IT ALL
            <br />
            <span className="text-stone-200">BEGINS.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-2xl">
            Our quarries are the foundation of our business, providing the raw
            materials that become architectural masterpieces.
          </p>
        </motion.div>

        {/* Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {statsToDisplay.map((stat, index) => (
            <motion.div
              key={stat.id}
              className="text-center"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              <div className="text-4xl md:text-5xl font-bold text-stone-100 mb-2">
                {stat.value}{stat.suffix}
              </div>
              <p className="text-stone-400 text-sm tracking-wider uppercase">
                {stat.label}
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Quarry Features */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            className="space-y-8"
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h3 className="text-2xl md:text-3xl font-semibold text-stone-100">
              World-Class Quarry Operations
            </h3>
            <p className="text-stone-300 leading-relaxed">
              Our quarries span over 250 hectares and contain premium reserves of
              marble, travertine, granite, limestone, and onyx. We employ the most
              advanced extraction technologies to ensure maximum yield and
              minimal environmental impact.
            </p>
            <p className="text-stone-300 leading-relaxed">
              Each block is carefully selected by our expert geologists and quality
              control team to ensure only the finest material continues through
              our production process.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-8 border-t border-stone-700/50">
              {[
                { icon: Mountain, title: '250+ Hectares', subtitle: 'Quarry Area' },
                { icon: Layers, title: '10M+ Tons', subtitle: 'Stone Reserves' },
                { icon: Ruler, title: '8,000+ Blocks', subtitle: 'Monthly Production' },
                { icon: Truck, title: 'Global Export', subtitle: 'Worldwide Shipping' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.title}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.6 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="w-12 h-12 rounded-lg bg-stone-800/50 border border-stone-600/30 flex items-center justify-center">
                    <feature.icon className="w-6 h-6 text-stone-300" />
                  </div>
                  <div>
                    <p className="text-stone-100 font-semibold">{feature.title}</p>
                    <p className="text-stone-400 text-sm">{feature.subtitle}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            {/* Quarry Gallery */}
            <div className="grid grid-cols-2 gap-4">
              {[
                '/images/quarry/quarry-1.jpg',
                '/images/quarry/quarry-2.jpg',
                '/images/quarry/quarry-3.jpg',
                '/images/quarry/quarry-4.jpg',
              ].map((image, index) => (
                <motion.div
                  key={index}
                  className="aspect-square rounded-2xl overflow-hidden"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div
                    className="w-full h-full bg-gradient-to-br from-stone-700 to-stone-800"
                    style={{
                      backgroundImage: image ? `url(${image})` : undefined,
                      backgroundSize: 'cover',
                      backgroundPosition: 'center',
                    }}
                  />
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
