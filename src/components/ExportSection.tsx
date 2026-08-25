'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { exportRegions, exportStatistics, logisticsCapabilities } from '@/data/export';
import { cn, animateValue } from '@/lib/utils';
import { Globe, MapPin, Package, Ship, Truck, Plane, CheckCircle, Clock } from 'lucide-react';

export default function ExportSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [animatedStats, setAnimatedStats] = useState<Record<string, number>>({});
  const [hasAnimated, setHasAnimated] = useState(false);
  const [activeRegion, setActiveRegion] = useState<string | null>(null);

  useEffect(() => {
    if (isInView && !hasAnimated) {
      Object.entries(exportStatistics).forEach(([key, value]) => {
        if (typeof value === 'number') {
          animateValue(0, value, 2000, (val) => {
            setAnimatedStats((prev) => ({
              ...prev,
              [key]: Math.round(val),
            }));
          });
        }
      });
      setHasAnimated(true);
    }
  }, [isInView, hasAnimated]);

  const stats = [
    { id: 'totalCountries', label: 'Countries', value: animatedStats.totalCountries ?? 0 },
    { id: 'annualProduction', label: 'Annual Production', value: animatedStats.annualProduction ?? 0, suffix: ' Tons' },
    { id: 'totalExported', label: 'Total Exported', value: animatedStats.totalExported ?? 0, suffix: ' Tons' },
    { id: 'internationalProjects', label: 'Projects', value: animatedStats.internationalProjects ?? 0, suffix: '+' },
  ];

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 relative overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0">
        <div
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: 'url("/images/world-map-dark.png")',
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-black/40 to-black/80" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="text-center mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-stone-400 text-sm tracking-widest uppercase mb-6 block">
            Global Reach
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            FROM OUR QUARRIES
            <br />
            <span className="text-stone-200">TO THE WORLD.</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-3xl mx-auto">
            With a robust logistics network and strategic partnerships, we deliver
            premium natural stone to architectural projects across six continents.
          </p>
        </motion.div>

        {/* Export Statistics */}
        <motion.div
          className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {stats.map((stat, index) => (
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

        {/* Export Regions */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-20"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          {/* World Map Visualization */}
          <div className="relative aspect-video rounded-2xl overflow-hidden">
            <div
              className="absolute inset-0"
              style={{
                backgroundImage: 'url("/images/world-map-dark.png")',
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            />
            
            {/* Region Highlights */}
            {exportRegions.map((region, index) => (
              <motion.div
                key={region.id}
                className={cn(
                  'absolute cursor-pointer',
                  activeRegion === region.id ? 'z-20' : 'z-10'
                )}
                initial={{ opacity: 0, scale: 0.5 }}
                animate={isInView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 0.8, delay: 0.6 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                whileHover={{ scale: 1.1 }}
                onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
              >
                <div
                  className={cn(
                    'w-4 h-4 rounded-full border-2 transition-all duration-300',
                    activeRegion === region.id
                      ? 'border-stone-100 bg-stone-100'
                      : 'border-stone-400/50 bg-transparent'
                  )}
                  style={{
                    left: `${region.coordinates.lng}%`,
                    top: `${region.coordinates.lat}%`,
                  }}
                />
              </motion.div>
            ))}

            {/* Active Region Info */}
            {activeRegion && (
              <motion.div
                className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-lg border border-white/10 rounded-xl p-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
              >
                {exportRegions.find(r => r.id === activeRegion) && (
                  <>
                    <h4 className="text-stone-100 font-semibold mb-2">
                      {exportRegions.find(r => r.id === activeRegion)?.name}
                    </h4>
                    <p className="text-stone-400 text-sm">
                      Countries: {exportRegions.find(r => r.id === activeRegion)?.countries.join(', ')}
                    </p>
                  </>
                )}
              </motion.div>
            )}
          </div>

          {/* Region List */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-stone-100 mb-8">
              Our Export Markets
            </h3>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {exportRegions.map((region, index) => (
                <motion.button
                  key={region.id}
                  onClick={() => setActiveRegion(activeRegion === region.id ? null : region.id)}
                  className={cn(
                    'flex items-center justify-between p-6 rounded-xl border transition-all duration-300 text-left',
                    activeRegion === region.id
                      ? 'bg-stone-100/10 border-stone-400/50'
                      : 'bg-transparent border-stone-600/30 hover:bg-stone-100/5 hover:border-stone-500/50'
                  )}
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.8 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div>
                    <h4 className="text-stone-100 font-medium">{region.name}</h4>
                    <p className="text-stone-400 text-sm">{region.countries.length} countries</p>
                  </div>
                  <MapPin className="w-5 h-5 text-stone-400" />
                </motion.button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Logistics Capabilities */}
        <motion.div
          className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold text-stone-100">
              Comprehensive Logistics
            </h3>
            <p className="text-stone-300 leading-relaxed">
              Our logistics team ensures seamless delivery from our facilities to
              your project site, anywhere in the world. We handle all aspects of
              shipping, customs, and documentation.
            </p>
            
            <div className="grid grid-cols-2 gap-6 pt-8 border-t border-stone-700/50">
              {logisticsCapabilities.map((capability, index) => (
                <motion.div
                  key={capability}
                  className="flex items-center space-x-4"
                  initial={{ opacity: 0, x: -20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.6, delay: 1 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
                >
                  <div className="w-8 h-8 rounded-lg bg-stone-800/50 border border-stone-600/30 flex items-center justify-center">
                    <CheckCircle className="w-4 h-4 text-stone-300" />
                  </div>
                  <span className="text-stone-300 text-sm">{capability}</span>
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
            {/* Logistics Image */}
            <div className="aspect-video rounded-2xl overflow-hidden">
              <div
                className="w-full h-full bg-gradient-to-br from-stone-700 to-stone-800"
                style={{
                  backgroundImage: 'url("/images/export/logistics.jpg")',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
            </div>
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
            
            {/* Transport Icons */}
            <div className="absolute bottom-6 left-6 right-6 flex justify-between">
              <motion.div
                className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                whileHover={{ scale: 1.2, y: -5 }}
              >
                <Ship className="w-6 h-6 text-stone-100" />
              </motion.div>
              <motion.div
                className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                whileHover={{ scale: 1.2, y: -5 }}
              >
                <Truck className="w-6 h-6 text-stone-100" />
              </motion.div>
              <motion.div
                className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                whileHover={{ scale: 1.2, y: -5 }}
              >
                <Plane className="w-6 h-6 text-stone-100" />
              </motion.div>
              <motion.div
                className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-sm flex items-center justify-center"
                whileHover={{ scale: 1.2, y: -5 }}
              >
                <Package className="w-6 h-6 text-stone-100" />
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
