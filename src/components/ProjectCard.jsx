import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ExternalLink, Sparkles, LayoutGrid, Layers, X } from 'lucide-react';

// Import project images
import Project1 from '../assets/P1Shoply.png';
import Project2 from '../assets/Project2.png';
import Project3 from '../assets/Project3.png'; 
import Project4 from '../assets/P4QuickMart.png';

const projects = [
  {
    id: 'shoply',
    title: 'Shoply',
    role: 'Full-Stack Developer',
    tech: ['Next.js', 'React', 'Tailwind CSS', 'Context API'],
    description:
      'A full e-commerce capstone project with cart management, wishlist, a slide-out cart drawer, and search/filter/sort — built with the Next.js App Router and DummyJSON as the product API.',
    image: Project1,
    link: 'https://shoply-peach.vercel.app/',
    // Bottom-most card: Tilted left & pushed slightly upward to peek out top-left
    rotation: -8,
    xOffset: -28,
    yOffset: -12,
  },
  {
    id: 'recipelens',
    title: 'RecipeLens',
    role: 'Full-Stack Developer',
    tech: ['React', 'Spoonacular API', 'Gemini API', 'Docker', 'AWS EC2'],
    description:
      'A recipe discovery app with an AI chat assistant for cooking questions, deployed via Docker on AWS EC2 with a companion Node.js/Express backend.',
    image: Project2,
    link: 'https://recipelens.netlify.app',
    // 2nd layer: Tilted right & pushed right to fan out top-right
    rotation: -6,
    xOffset: -24,
    yOffset: -6,
  },
  {
    id: 'glowbeauty',
    title: 'Glow Beauty Salon',
    role: 'Frontend Developer (Freelance)',
    tech: ['React', 'Tailwind CSS'],
    description:
      'A freelance client site for a beauty salon — services, testimonials, and a floating WhatsApp booking button, built mobile-first and deployed on Netlify.',
    image: Project3,
    link: 'https://glowbeautysalonnn.netlify.app',
    // 3rd layer: Slightly counter-tilted left & dropped down to show bottom-left corner
    rotation: -3,
    xOffset: -14,
    yOffset: 0,
  },
  {
    id: 'quickmart',
    title: 'QuickMart E-Commerce',
    role: 'Frontend Developer',
    tech: ['React', 'Tailwind CSS'],
    description:
      'A feature-rich e-commerce platform offering a seamless shopping experience with real-time quantity controls and dynamic cart management.',
    image: Project4,
    link: 'https://quickmartwebsite.netlify.app/',
    // Top-most hero card: Centered, straight hero orientation
    rotation: 0,
    xOffset: 0,
    yOffset: 0,
  },
];

const ProjectCard = () => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const check = () => setIsMobile(window.innerWidth < 640);
    check();
    window.addEventListener('resize', check);
    return () => window.removeEventListener('resize', check);
  }, []);

  return (
    <div className="relative w-full bg-slate-950 text-white rounded-3xl p-6 md:p-12 shadow-2xl border border-slate-800 my-8 overflow-hidden transition-all duration-500">
      {/* Background Ambient Glows */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Section */}
      <div className="relative z-20 text-center max-w-2xl mx-auto mb-8">
        <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-sky-400 bg-sky-500/10 border border-sky-500/20 mb-3">
          <Sparkles size={14} /> Interactive Deck
        </span>
        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight">
          Featured Projects
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-2">
          {isExpanded
            ? 'Click any project to visit its live demo or collapse the grid.'
            : 'Click or hover over the stacked cards below to fan out all projects.'}
        </p>

        {/* Toggle Button */}
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="mt-4 inline-flex items-center gap-2 px-5 py-2 rounded-full bg-slate-800 hover:bg-slate-700 text-sky-400 font-semibold text-xs border border-slate-700 transition-colors shadow-lg"
        >
          {isExpanded ? (
            <>
              <Layers size={15} /> Collapse Stack
            </>
          ) : (
            <>
              <LayoutGrid size={15} /> Expand All 4 Projects
            </>
          )}
        </button>
      </div>

      {/* Main Cards Deck / Grid Container */}
      <div className="relative z-10 w-full min-h-[460px] h-full flex justify-center items-center">
        <motion.div
          layout
          className={
            isExpanded
              ? 'grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 w-full max-w-5xl my-4'
              : `relative ${isMobile ? 'w-full max-w-xs h-[520px]' : 'w-[320px] sm:w-[380px] h-[400px]'} cursor-pointer`
          }
          onClick={() => !isExpanded && setIsExpanded(true)}
          onMouseEnter={() => !isExpanded && setIsHovered(true)}
          onMouseLeave={() => !isExpanded && setIsHovered(false)}
        >
          {projects.map((project, index) => {
            // Stack offset calculations when collapsed
            const mobileFactor = isMobile ? 0.5 : 1;
            const hoverSpread = isHovered ? (index - 1.5) * 25 * mobileFactor : 0;
            const hoverRotation = isHovered ? (index - 1.5) * 5 * mobileFactor : project.rotation * mobileFactor;

            return (
      // Individual Project Card  
              <motion.div
                key={project.id}
                layout
                transition={{
                  type: 'spring',
                  stiffness: 260,
                  damping: 25,
                }}
                style={
                  !isExpanded
                    ? {
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        // Reverses zIndex so the last array item sits on top
                        zIndex: project.id === 'quickmart' ? 10 : index + 1,
                      }
                    : {
                        position: 'relative',
                        zIndex: 1,
                      }
                }
                animate={
                  !isExpanded
                    ? {
                        // Smooth dynamic fanning calculation centered around index 1.5
                        x: project.xOffset * mobileFactor + (isHovered ? (index - 1.5) * 35 * mobileFactor : 0),
                        y: project.yOffset * mobileFactor + (isHovered ? (index - 1.5) * -4 * mobileFactor : 0),
                        rotate: isHovered ? (index - 1.5) * 8 * mobileFactor : project.rotation * mobileFactor,
                        scale: isHovered ? (project.id === 'quickmart' ? 1.03 : 1.01) : 1,
                      }
                    : {
                        x: 0,
                        y: 0,
                        rotate: 0,
                        scale: 1,
                      }
                }
                className="w-full md:h-[460px] h-[400px] rounded-2xl overflow-hidden  bg-slate-900 border border-slate-800 shadow-2xl flex flex-col justify-between group cursor-pointer"
              >

      {/* Card Top Banner / Image */}
                <div className="relative w-full aspect-video bg-slate-950 overflow-hidden border-b border-slate-800 flex-shrink-0">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                  <span className="absolute top-3 left-3 text-[11px] font-semibold px-2.5 py-1 rounded-full bg-slate-950/85 backdrop-blur-md text-sky-400 border border-slate-700/80 shadow-md">
                    {project.role}
                  </span>
                </div>

      {/* Card Body */}
                <div className="p-4 flex-1 flex flex-col justify-between text-left overflow-hidden">
                  <div>
                    <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
                      {project.title}
                    </h3>
                    <p className="text-slate-300 text-xs leading-relaxed line-clamp-2">
                      {project.description}
                    </p>
                  </div>

                  <div className="pt-2 border-t border-slate-800/80">
      {/* Tech Pills */}
                    <div className="flex flex-wrap gap-1.5 mb-3">
                      {project.tech.map((t, idx) => (
                        <span
                          key={idx}
                          className="text-[10px] font-medium px-2 py-0.5 rounded-md bg-slate-800 text-slate-300 border border-slate-700/60"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

      {/* Button */}
                    {project.link ? (
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()} // Prevents card collapse on link click
                        className="project-demo-link inline-flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs transition-colors shadow-md shadow-sky-500/20"
                      >
                        <span>View Demo</span>
                        <ExternalLink size={13} />
                      </a>
                    ) : (
                      <span className="block text-center text-[11px] text-slate-500 italic py-1">
                        Demo Link Coming Soon
                      </span>
                    )}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </div>
  );
};

export default ProjectCard;