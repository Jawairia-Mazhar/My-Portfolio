import React from 'react';
import { motion } from 'motion/react';
import coverImage from '../assets/coverImg.png';
import { GitBranch, BadgeCheck, ArrowDown } from 'lucide-react';
import { Spotlight } from '../components/motion-primitives/spotlight';

// Stagger container - controls timing between children
const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.1,
    },
  },
};

// Each text/element block fades up into place
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' } },
};

// Typewriter-style container for the paragraph - very fast stagger between words
const typewriterContainer = {
  hidden: { opacity: 1 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.6, // waits for heading to finish first
    },
  },
};

// Each word snaps in with no movement - just appears, like typing
const word = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { duration: 0.10 } },
};

const paragraphText =
  "A Computer Science student and aspiring web developer. I love creating interactive web experiences using JavaScript, React, and Tailwind CSS. I learn by building projects, exploring UI/UX, and constantly improving my skills. My goal is to craft websites that are not just functional, but also engaging and user-friendly.";

const Hero = () => {
  return (
    <section
      className="relative isolate flex flex-col scroll-mt-24 md:flex-row justify-between items-center px-6 md:px-20 py-10 md:py-20 overflow-hidden"
      id="hero"
    >
    <Spotlight
      className="-top-40 left-0 md:left-60 md:-top-20"
      fill="63, 163, 213"
      springOptions={{ stiffness: 300, damping: 30, mass: 0.2 }}
    />
      {/* grid background */}
      <div
        className="absolute inset-0 -z-10"
        style={{
          backgroundImage: `
            linear-gradient(to right, rgba(0,0,0,0.06) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(0,0,0,0.06) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px',
        }}
      />

      <motion.div
        className="text-xs md:text-sm md:leading-10 md:mt-25 relative z-10"
        variants={container}
        initial="hidden"
        animate="show"
      >
        <motion.p
          variants={item}
          className="font-medium text-(--primary) mb-2 tracking-wide text-sm md:text-base"
        >
          👋 Welcome to my portfolio
        </motion.p>

        <motion.h1 variants={item} className="text-5xl md:text-5xl mb-4 font-semibold">
          Hi, I'm <span className="text-(--primary)">Jawairia Mazhar</span>
        </motion.h1>

        <motion.p
          variants={typewriterContainer}
          className="p-1 text-left md:leading-7 text-wrap md:max-w-4xl text-base tracking-wide text-var(--text)"
        >
          {paragraphText.split(' ').map((w, i) => (
            <motion.span key={i} variants={word} className="inline-block mr-[0.25em]">
              {w}
            </motion.span>
          ))}
        </motion.p>

        {/* CTA buttons */}
        <motion.div variants={item} className="flex flex-wrap gap-4 mt-6">
          <motion.a
            href="#projects"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="bg-(--secondary) text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-(--secondary) transition"
          >
            View My Work
          </motion.a>
          <motion.a
            href="#contact"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="border border-gray-300 px-6 py-3 rounded-full text-sm font-medium hover:bg-gray-50 transition"
          >
            Get In Touch
          </motion.a>
        </motion.div>

        {/* social links */}
        <motion.div variants={item} className="flex gap-4 mt-6">
          <motion.a
            href="https://github.com/Jawairia-Mazhar"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: -5 }}
            className="transition text-var(--text) hover:text-(--primary)"

          >
            <GitBranch size={20} />
          </motion.a>
          <motion.a
            href="https://linkedin.com/in/jawairiamazhar21"
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.2, rotate: 5 }}
            className="transition text-var(--text) hover:text-(--primary)"
          >
            <BadgeCheck size={20} />
          </motion.a>
        </motion.div>
      </motion.div>

      {/* <motion.img
        initial={{ opacity: 0, x: 40 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.7, ease: 'easeOut', delay: 0.2 }}
        className="w-70 h-70 mt-5 md:w-120 md:h-120 mx-auto object-contain md:mx-0 mb-6 md:mb-0 relative z-10"
        src={coverImage}
        alt="Jawairia Mazhar"
      /> */}

      {/* scroll hint */}
      <a
        href="#about"
        className="hidden md:flex absolute bottom-4 left-1/2 -translate-x-1/2 text-gray-400 animate-bounce"
      >
        <ArrowDown size={20} />
      </a>
    </section>
  );
};

export default Hero;