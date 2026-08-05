import React from 'react';
import { motion } from 'framer-motion'; // or 'motion/react' depending on your package setup
import coverImage from '../assets/coverImg.png';
import { GitBranch, BadgeCheck, ArrowDown, Sparkles, Code2, Globe } from 'lucide-react';
import { Spotlight } from '../components/motion-primitives/spotlight';

// Container variant controls parent-to-child stagger timing
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.12,
      delayChildren: 0.1,
    },
  },
};

// Smooth fade & slide upward for elements
const item = {
  hidden: { opacity: 0, y: 25 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } 
  },
};

// Fast typewriter word animation
const typewriterContainer = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.035,
      delayChildren: 0.5,
    },
  },
};

const word = {
  hidden: { opacity: 0, y: 5 },
  show: { 
    opacity: 1, 
    y: 0, 
    transition: { duration: 0.2 } 
  },
};

const paragraphText =
  "Final-year CS student building real products with React, Next.js, and Tailwind — currently shipping Shoply, an e-commerce platform, while growing into full-stack (MERN) development.";

const Hero = () => {
  return (
    <section
      className="relative isolate flex flex-col min-h-[90vh] justify-center scroll-mt-24 md:flex-row items-center px-6 md:px-20 py-12 md:py-20 overflow-hidden"
      id="hero"
    >
      {/* Background Spotlight Visual */}
      <Spotlight
        className="-top-40 left-0 md:left-60 md:-top-20 opacity-80"
        fill="63, 163, 213"
        springOptions={{ stiffness: 300, damping: 30, mass: 0.2 }}
      />

      {/* Grid Pattern Background */}
      <div
        className="absolute inset-0 -z-10 opacity-60"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.05) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      {/* Soft Ambient Radial Blur */}
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 -z-10 w-96 h-96 bg-sky-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Left Column: Hero Content */}
      <motion.div
        className="flex-1 text-xs md:text-sm relative z-10 max-w-2xl"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Welcome Pill */}
        <motion.div variants={item} className="inline-block mb-3">
          <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border border-sky-500/20 bg-sky-500/5 text-(--primary) font-medium text-xs md:text-sm backdrop-blur-md">
            <Sparkles size={14} className="animate-pulse text-sky-500" />
            <span>Welcome to my portfolio</span>
          </span>
        </motion.div>

        {/* Main Headline */}
        <motion.h1 
          variants={item} 
          className="text-4xl sm:text-5xl md:text-6xl mb-4 font-bold tracking-tight text-gray-900 leading-[1.15]"
        >
          Hi, I'm{' '}
          <span className="relative inline-block text-(--primary)">
            Jawairia Mazhar
          </span>
        </motion.h1>

        {/* Animated Typewriter Paragraph */}
        <motion.p
          variants={typewriterContainer}
          className="text-left md:leading-relaxed text-wrap max-w-xl text-base md:text-lg tracking-wide text-gray-600 mb-8"
        >
          {paragraphText.split(' ').map((w, i) => (
            <motion.span key={i} variants={word} className="inline-block mr-[0.28em]">
              {w}
            </motion.span>
          ))}
        </motion.p>

        {/* Call To Action Buttons */}
        <motion.div variants={item} className="flex flex-wrap items-center gap-4 mb-8">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="relative group overflow-hidden bg-(--secondary) text-white px-7 py-3.5 rounded-full text-sm font-semibold shadow-lg shadow-sky-500/20 hover:shadow-sky-500/30 transition-all duration-300"
          >
            <span className="relative z-10 flex items-center gap-2">
              View My Work
              <Code2 size={16} className="transition-transform group-hover:translate-x-1" />
            </span>
          </motion.a>

          <motion.a
            href="#contact"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="border border-gray-300/80 bg-white/50 backdrop-blur-sm px-7 py-3.5 rounded-full text-sm font-semibold text-gray-700 hover:bg-white hover:border-gray-400 shadow-sm transition-all duration-300"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* Social Links */}
        <motion.div variants={item} className="flex items-center gap-3">
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400 mr-2">Connect:</span>
          
          <motion.a
            href="https://github.com/Jawairia-Mazhar"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-full bg-gray-100 text-gray-700 hover:bg-gray-900 hover:text-white transition-colors duration-300 shadow-sm"
            aria-label="GitHub Profile"
          >
            <GitBranch size={18} />
          </motion.a>

          <motion.a
            href="https://linkedin.com/in/jawairiamazhar21"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="p-2.5 rounded-full bg-gray-100 text-gray-700 hover:bg-[#0A66C2] hover:text-white transition-colors duration-300 shadow-sm"
            aria-label="LinkedIn Profile"
          >
            <BadgeCheck size={18} />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* Right Column: Hero Graphic / Profile Showcase */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.3 }}
        className="relative mt-12 md:mt-0 z-10 flex justify-center items-center"
      >
        {/* Glow behind image */}
        <div className="absolute inset-0 bg-gradient-to-tr from-sky-400/20 to-indigo-500/20 rounded-3xl blur-2xl transform rotate-6 scale-95 -z-10" />

        {/* Floating Profile Wrapper */}
        <motion.div 
          animate={{ y: [0, -10, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
          className="relative p-3 bg-white/60 border border-white/80 rounded-3xl backdrop-blur-md shadow-2xl shadow-sky-900/5"
        >
          <img
            className="w-64 h-64 sm:w-80 sm:h-80 md:w-96 md:h-96 object-cover rounded-2xl shadow-inner"
            src={coverImage}
            alt="Jawairia Mazhar"
          />

          {/* Floating Status Badge */}
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1, duration: 0.5 }}
            className="absolute -bottom-4 -left-4 bg-white/90 backdrop-blur-md px-4 py-2.5 rounded-2xl border border-gray-100 shadow-lg flex items-center gap-3"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <span className="text-xs font-semibold text-gray-800">Available for projects</span>
          </motion.div>

          {/* Floating Tech Badge */}
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1.2, duration: 0.5 }}
            className="absolute -top-4 -right-4 bg-white/90 backdrop-blur-md p-3 rounded-2xl border border-gray-100 shadow-lg flex items-center gap-2 text-sky-600"
          >
            <Globe size={18} className="animate-spin-slow" />
            <span className="text-xs font-semibold text-gray-800">Frontend Dev</span>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Smooth Animated Scroll Down Indicator */}
      <motion.a
        href="#about"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.5 }}
        className="hidden md:flex flex-col items-center gap-1 absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 hover:text-(--primary) transition-colors"
      >
        <span className="text-[10px] font-semibold tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={18} />
        </motion.div>
      </motion.a>
    </section>
  );
};

export default Hero;