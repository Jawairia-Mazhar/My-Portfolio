import React, { useState, useEffect } from 'react';
import { HashLink } from 'react-router-hash-link';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import logo from '../assets/JMIcon.png';

const navLinks = [
  { name: 'Home', to: '#hero' },
  { name: 'Skills', to: '#skills' },
  { name: 'Projects', to: '#projects' },
  { name: 'Contact', to: '#contact' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Handle shadow/opacity effect on scroll
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 backdrop-blur-md shadow-md py-2.5'
          : 'bg-white/90 backdrop-blur-sm py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 flex justify-between items-center">
        {/* Logo */}
        <HashLink smooth to="#hero" className="flex items-center gap-2 group">
          <motion.img
            whileHover={{ scale: 1.05, rotate: 3 }}
            whileTap={{ scale: 0.95 }}
            src={logo}
            alt="Jawairia Mazhar Logo"
            className="w-10 h-10 md:w-12 md:h-12 object-contain"
          />
        </HashLink>

        {/* Desktop Navigation */}
        <ul className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.name} className="relative group">
              <HashLink
                smooth
                to={link.to}
                className="text-sm font-medium text-gray-700 hover:text-sky-600 transition-colors py-1 block"
              >
                {link.name}
              </HashLink>
              {/* Subtle hover underline bar */}
              <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-sky-500 rounded-full transition-all duration-300 group-hover:w-full" />
            </li>
          ))}
        </ul>

        {/* Desktop CTA */}
        <div className="hidden md:block">
          <HashLink
            smooth
            to="#contact"
            className="px-5 py-2 rounded-full text-xs font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-colors shadow-sm shadow-sky-500/20"
          >
            Hire Me
          </HashLink>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors"
          aria-label="Toggle Navigation"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
            className="md:hidden bg-white/95 backdrop-blur-md border-b border-gray-100 overflow-hidden"
          >
            <ul className="flex flex-col px-6 py-4 gap-4">
              {navLinks.map((link) => (
                <li key={link.name}>
                  <HashLink
                    smooth
                    to={link.to}
                    onClick={() => setIsOpen(false)}
                    className="text-base font-medium text-gray-700 hover:text-sky-600 block py-1 transition-colors"
                  >
                    {link.name}
                  </HashLink>
                </li>
              ))}
              <li className="pt-2">
                <HashLink
                  smooth
                  to="#contact"
                  onClick={() => setIsOpen(false)}
                  className="inline-block w-full text-center py-2.5 rounded-full text-sm font-semibold bg-sky-500 text-white hover:bg-sky-600 transition-colors"
                >
                  Hire Me
                </HashLink>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}