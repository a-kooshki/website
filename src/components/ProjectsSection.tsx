'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import Link from 'next/link';
import { projects, projectCategories, getFeaturedProjects } from '@/data/projects';
import { cn } from '@/lib/utils';
import { ArrowRight, Building, Home, Hotel, Landmark, Store, Church, Trees } from 'lucide-react';

export default function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);

  const categoryIcons: Record<string, React.ReactNode> = {
    residences: <Home className="w-5 h-5" />,
    hotels: <Hotel className="w-5 h-5" />,
    commercial: <Store className="w-5 h-5" />,
    government: <Landmark className="w-5 h-5" />,
    religious: <Church className="w-5 h-5" />,
    interior: <Building className="w-5 h-5" />,
    landscaping: <Trees className="w-5 h-5" />,
  };

  const displayedProjects = selectedCategory
    ? projects.filter(project => project.category === selectedCategory).slice(0, 4)
    : getFeaturedProjects();

  return (
    <section
      ref={sectionRef}
      className="py-20 md:py-32 bg-stone-900/30"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Section Header */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <span className="text-stone-400 text-sm tracking-widest uppercase mb-6 block">
            Our Work
          </span>
          <h2 className="text-4xl md:text-6xl lg:text-7xl font-bold text-stone-100 mb-8">
            GLOBAL
            <br />
            <span className="text-stone-200">ARCHITECTURAL PROJECTS</span>
          </h2>
          <p className="text-xl md:text-2xl text-stone-300 max-w-2xl">
            From iconic landmarks to luxury residences, our stone graces the
            world\'s most prestigious architectural projects.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          className="mb-12 overflow-x-auto pb-4"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex space-x-4 min-w-max">
            <button
              onClick={() => setSelectedCategory(null)}
              className={cn(
                'px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 flex items-center space-x-2',
                selectedCategory === null
                  ? 'bg-stone-100 text-black'
                  : 'bg-transparent border border-stone-600/30 text-stone-300 hover:border-stone-500/50 hover:text-stone-100'
              )}
            >
              <span>All Projects</span>
            </button>
            {projectCategories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={cn(
                  'px-6 py-3 rounded-full text-sm font-medium tracking-wider uppercase transition-all duration-300 flex items-center space-x-2 whitespace-nowrap',
                  selectedCategory === category.id
                    ? 'bg-stone-100 text-black'
                    : 'bg-transparent border border-stone-600/30 text-stone-300 hover:border-stone-500/50 hover:text-stone-100'
                )}
              >
                <span>{category.name}</span>
              </button>
            ))}
          </div>
        </motion.div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {displayedProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className="group relative aspect-video rounded-2xl overflow-hidden cursor-pointer"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 + index * 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
              onHoverStart={() => setHoveredProject(project.id)}
              onHoverEnd={() => setHoveredProject(null)}
            >
              {/* Project Image */}
              <div
                className="absolute inset-0 bg-gradient-to-br from-stone-700 to-stone-800 transition-transform duration-500 group-hover:scale-105"
                style={{
                  backgroundImage: project.images[0] ? `url(${project.images[0]})` : undefined,
                  backgroundSize: 'cover',
                  backgroundPosition: 'center',
                }}
              />
              
              {/* Overlay Gradient */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />
              
              {/* Project Information */}
              <div className="absolute inset-0 flex flex-col justify-between p-6">
                <div className="flex justify-between items-start">
                  <span className="px-3 py-1.5 bg-black/50 backdrop-blur-sm rounded-full text-xs font-medium tracking-wider uppercase text-stone-100 flex items-center space-x-2">
                    {categoryIcons[project.category]}
                    <span>{project.category}</span>
                  </span>
                  <motion.div
                    className="w-10 h-10 bg-black/50 backdrop-blur-sm rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                    whileHover={{ scale: 1.1 }}
                  >
                    <ArrowRight className="w-5 h-5 text-stone-100" />
                  </motion.div>
                </div>
                
                <div className="flex flex-col space-y-2">
                  <h3 className="text-2xl font-semibold text-stone-100">{project.title}</h3>
                  <p className="text-stone-300 text-sm">{project.location}</p>
                </div>
              </div>

              {/* Hover Details */}
              {hoveredProject === project.id && (
                <motion.div
                  className="absolute inset-0 bg-black/90 backdrop-blur-sm flex flex-col justify-center p-6"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <h3 className="text-2xl font-semibold text-stone-100 mb-2">{project.title}</h3>
                  <p className="text-stone-300 text-sm mb-4">{project.location} | {project.year}</p>
                  <div className="space-y-3 text-stone-300 text-sm flex-1">
                    <div className="flex justify-between">
                      <span>Architect:</span>
                      <span className="text-stone-100">{project.architect}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Stone Used:</span>
                      <span className="text-stone-100">{project.stoneUsed.join(', ')}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quantity:</span>
                      <span className="text-stone-100">{project.quantity}</span>
                    </div>
                  </div>
                  <Link
                    href={`/projects/${project.id}`}
                    className="mt-6 inline-flex items-center justify-center w-full py-3 bg-stone-100 text-black font-medium text-sm tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300"
                  >
                    View Project
                  </Link>
                </motion.div>
              )}

              {/* Link to project detail */}
              <Link href={`/projects/${project.id}`} className="absolute inset-0" />
            </motion.div>
          ))}
        </div>

        {/* View All Button */}
        <motion.div
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <Link
            href="/projects"
            className="inline-flex items-center justify-center px-8 py-4 border border-stone-400/30 text-stone-100 font-semibold text-lg tracking-wider uppercase hover:bg-stone-100/10 hover:border-stone-400/50 transition-all duration-300 magnetic group"
          >
            <span>Explore All Projects</span>
            <motion.span
              className="ml-3"
              whileHover={{ x: 5 }}
            >
              →
            </motion.span>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
