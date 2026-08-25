'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navigation, ctaButton } from '@/data/navigation';
import { cn } from '@/lib/utils';
import { Menu, X, ChevronDown } from 'lucide-react';

export default function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    setActiveDropdown(null);
  }, [pathname]);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
    if (!isMobileMenuOpen) {
      setActiveDropdown(null);
    }
  };

  const toggleDropdown = (id: string) => {
    setActiveDropdown(activeDropdown === id ? null : id);
  };

  return (
    <>
      {/* Desktop Navigation */}
      <motion.nav
        className={cn(
          'fixed top-0 left-0 right-0 z-50 transition-all duration-500',
          isScrolled
            ? 'bg-black/80 backdrop-blur-lg border-b border-white/10'
            : 'bg-transparent'
        )}
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.25, 0.46, 0.45, 0.94] }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link href="/" className="flex items-center space-x-3">
              <motion.div
                className="w-10 h-10 bg-gradient-to-br from-stone-100 to-stone-300 rounded-lg flex items-center justify-center"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="text-black font-bold text-lg tracking-tight">A</span>
              </motion.div>
              <span className="text-stone-100 font-semibold text-lg tracking-wide hidden sm:block">
                KOOSHKI
              </span>
            </Link>

            {/* Desktop Menu */}
            <div className="hidden lg:flex items-center space-x-8">
              {navigation.map((item) => (
                <div key={item.label} className="relative group">
                  {item.children ? (
                    <>
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex items-center space-x-1 text-stone-200 hover:text-stone-100 transition-colors duration-300 text-sm font-medium tracking-wider uppercase"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'w-4 h-4 transition-transform duration-300',
                            activeDropdown === item.label ? 'rotate-180' : ''
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -10 }}
                            transition={{ duration: 0.2 }}
                            className="absolute top-full left-0 mt-2 w-60 bg-black/90 backdrop-blur-lg border border-white/10 rounded-lg shadow-2xl"
                            onMouseLeave={() => setActiveDropdown(null)}
                          >
                            <div className="py-3">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className="block px-6 py-2 text-stone-300 hover:text-stone-100 hover:bg-white/5 transition-all duration-200 text-sm"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'text-stone-200 hover:text-stone-100 transition-colors duration-300 text-sm font-medium tracking-wider uppercase',
                        pathname === item.href ? 'text-stone-100' : ''
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}
            </div>

            {/* CTA Button */}
            <div className="hidden lg:block">
              <Link
                href={ctaButton.href}
                className="px-6 py-2.5 bg-stone-100 text-black font-medium text-sm tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300 magnetic"
              >
                {ctaButton.label}
              </Link>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={toggleMobileMenu}
              className="lg:hidden p-2 text-stone-200 hover:text-stone-100 transition-colors"
            >
              {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Navigation Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            className="fixed inset-0 bg-black/95 backdrop-blur-lg z-40 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
          >
            <motion.div
              className="flex flex-col items-center justify-center h-full px-6"
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 50, opacity: 0 }}
              transition={{ duration: 0.4, ease: [0.25, 0.46, 0.45, 0.94] }}
            >
              {navigation.map((item) => (
                <div key={item.label} className="w-full mb-4">
                  {item.children ? (
                    <div className="flex flex-col items-center">
                      <button
                        onClick={() => toggleDropdown(item.label)}
                        className="flex items-center space-x-2 text-stone-100 text-xl font-medium mb-4"
                      >
                        <span>{item.label}</span>
                        <ChevronDown
                          className={cn(
                            'w-5 h-5 transition-transform duration-300',
                            activeDropdown === item.label ? 'rotate-180' : ''
                          )}
                        />
                      </button>
                      <AnimatePresence>
                        {activeDropdown === item.label && (
                          <motion.div
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            transition={{ duration: 0.3 }}
                            className="w-full overflow-hidden"
                          >
                            <div className="flex flex-col items-center space-y-3">
                              {item.children.map((child) => (
                                <Link
                                  key={child.label}
                                  href={child.href}
                                  className="text-stone-300 hover:text-stone-100 text-lg transition-colors duration-200 py-2"
                                >
                                  {child.label}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      href={item.href}
                      className={cn(
                        'text-stone-100 text-xl font-medium mb-4 transition-colors duration-200',
                        pathname === item.href ? 'text-stone-100' : 'hover:text-stone-300'
                      )}
                    >
                      {item.label}
                    </Link>
                  )}
                </div>
              ))}

              <Link
                href={ctaButton.href}
                className="mt-8 px-8 py-3 bg-stone-100 text-black font-medium text-lg tracking-wider uppercase hover:bg-stone-200 transition-colors duration-300 magnetic"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {ctaButton.label}
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
