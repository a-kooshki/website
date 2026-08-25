'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import Link from 'next/link';
import { navigation } from '@/data/navigation';
import { stoneCategories } from '@/data/stones';
import { cn } from '@/lib/utils';
import { Mail, Phone, Globe, MessageSquare } from 'lucide-react';

export default function Footer() {
  const sectionRef = useRef<HTMLElement>(null);
  const isInView = useInView(sectionRef, { once: true, margin: '-100px' });

  const socialLinks = [
    { icon: MessageSquare, href: '#', label: 'Contact' },
    { icon: Globe, href: '#', label: 'Website' },
    { icon: Mail, href: 'mailto:info@akooshki.com', label: 'Email' },
  ];

  const contactInfo = [
    { icon: Mail, label: 'Email', value: 'info@akooshki.com' },
    { icon: Phone, label: 'Phone', value: '+98 21 1234 5678' },
    { icon: Globe, label: 'Location', value: 'Tehran, Iran' },
  ];

  return (
    <footer
      ref={sectionRef}
      className="py-20 md:py-32 bg-black/80 backdrop-blur-3xl border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-6">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <div className="flex items-center space-x-3 mb-6">
              <motion.div
                className="w-12 h-12 bg-gradient-to-br from-stone-100 to-stone-300 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
              >
                <span className="text-black font-bold text-xl tracking-tight">A</span>
              </motion.div>
              <span className="text-stone-100 font-semibold text-xl tracking-wide">
                KOOSHKI
              </span>
            </div>
            <p className="text-stone-400 mb-8 leading-relaxed">
              Premium natural stone from the heart of the earth to architectural
              masterpieces around the world. Quality, craftsmanship, and
              international excellence.
            </p>
            <div className="flex space-x-4">
              {socialLinks.map((link) => (
                <motion.a
                  key={link.label}
                  href={link.href}
                  className="w-10 h-10 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center text-stone-400 hover:text-stone-100 hover:bg-stone-100/10 transition-colors duration-300"
                  whileHover={{ scale: 1.1, y: -2 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <link.icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </motion.div>

          {/* Navigation Links */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h4 className="text-stone-100 font-semibold text-lg tracking-wider uppercase mb-6">
              Navigation
            </h4>
            <ul className="space-y-4">
              {navigation.map((item) => (
                <li key={item.label}>
                  <Link
                    href={item.href}
                    className="text-stone-400 hover:text-stone-100 transition-colors duration-300 group flex items-center justify-between"
                  >
                    <span>{item.label}</span>
                    <motion.span
                      className="text-stone-600 group-hover:text-stone-100"
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Stone Categories */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h4 className="text-stone-100 font-semibold text-lg tracking-wider uppercase mb-6">
              Stone Collection
            </h4>
            <ul className="space-y-4">
              {stoneCategories.map((category) => (
                <li key={category.id}>
                  <Link
                    href={`/stones/${category.id}`}
                    className="text-stone-400 hover:text-stone-100 transition-colors duration-300 group flex items-center justify-between"
                  >
                    <span>{category.name}</span>
                    <motion.span
                      className="text-stone-600 group-hover:text-stone-100"
                      whileHover={{ x: 5 }}
                    >
                      →
                    </motion.span>
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.25, 0.46, 0.45, 0.94] }}
          >
            <h4 className="text-stone-100 font-semibold text-lg tracking-wider uppercase mb-6">
              Contact Us
            </h4>
            <ul className="space-y-4">
              {contactInfo.map((info) => (
                <li key={info.label} className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-stone-800/50 border border-stone-600/30 flex items-center justify-center">
                    <info.icon className="w-5 h-5 text-stone-400" />
                  </div>
                  <div>
                    <p className="text-stone-500 text-xs tracking-wider uppercase">
                      {info.label}
                    </p>
                    <p className="text-stone-300 text-sm">{info.value}</p>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          className="border-t border-white/10 pt-12"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
        >
          <div className="flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
            <div className="text-stone-500 text-sm">
              © {new Date().getFullYear()} A-Kooshki. All rights reserved.
            </div>
            <div className="text-center">
              <p className="text-2xl md:text-3xl font-bold text-stone-100 tracking-wider uppercase">
                NATURAL STONE. GLOBAL VISION.
              </p>
            </div>
            <div className="flex space-x-6 text-stone-500 text-sm">
              <Link href="/privacy" className="hover:text-stone-300 transition-colors">
                Privacy Policy
              </Link>
              <Link href="/terms" className="hover:text-stone-300 transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}
