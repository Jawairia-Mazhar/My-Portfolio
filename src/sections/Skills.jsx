// src/components/Skills.jsx
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, X, Terminal, Cpu } from 'lucide-react';
import SkillCard from '../components/SkillCard';

// Import Icons
import htmlIcon from '../assets/html.png';
import cssIcon from '../assets/css.png';
import jsIcon from '../assets/js.png';
import reactIcon from '../assets/react.png';
import tailwindIcon from '../assets/tailwind.png';
import githubIcon from '../assets/githubicon.png';
import gitIcon from '../assets/git.png';
import firebaseIcon from '../assets/firebase.png';
import netlifyIcon from "../assets/netlify.webp";
import nextIcon from "../assets/nextjs.png";

const allSkills = [
  { id: 'html', name: "HTML5", logo: htmlIcon, color: "orange", category: "Core", level: "Advanced", desc: "Semantic markup, accessibility (a11y), and web standards." },
  { id: 'css', name: "CSS3", logo: cssIcon, color: "blue", category: "Core", level: "Advanced", desc: "Responsive layouts, Flexbox, CSS Grid, and custom animations." },
  { id: 'js', name: "JavaScript", logo: jsIcon, color: "yellow", category: "Core", level: "Intermediate", desc: "ES6+, Async/Await, DOM manipulation, and dynamic state logic." },
  { id: 'react', name: "React", logo: reactIcon, color: "cyan", category: "Frameworks", level: "Advanced", desc: "Component architecture, React Hooks, Context API, and state optimization." },
  { id: 'next', name: "Next.js", logo: nextIcon, color: "black", category: "Frameworks", level: "Intermediate", desc: "App Router, Server Components, SSR, and API routing." },
  { id: 'tailwind', name: "TailwindCSS", logo: tailwindIcon, color: "teal", category: "Frameworks", level: "Advanced", desc: "Utility-first styling, design system tokens, and dark mode configuration." },
  { id: 'git', name: "Git", logo: gitIcon, color: "red", category: "Tools", level: "Intermediate", desc: "Version control, branching strategies, and commit history management." },
  { id: 'github', name: "GitHub", logo: githubIcon, color: "black", category: "Tools", level: "Intermediate", desc: "Collaborative development, pull requests, issue tracking, and GitHub Actions." },
  { id: 'firebase', name: "Firebase", logo: firebaseIcon, color: "orange", category: "Tools", level: "Intermediate", desc: "Realtime Database, Authentication, Firestore, and static hosting." },
  { id: 'netlify', name: "Netlify", logo: netlifyIcon, color: "cyan", category: "Tools", level: "Intermediate", desc: "Continuous deployment pipelines, custom domains, and serverless functions." },
];

const categories = ["All", "Core", "Frameworks", "Tools"];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 }
  }
};

const Skills = () => {
  const [activeTab, setActiveTab] = useState("All");
  const [selectedSkill, setSelectedSkill] = useState(null);

  const filteredSkills = activeTab === "All" 
    ? allSkills 
    : allSkills.filter(skill => skill.category === activeTab);

  return (
    <section id="skills" className="relative py-16 md:py-28 px-4 md:px-10 lg:px-20 max-w-7xl mx-auto scroll-mt-20 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-1/4 -right-20 w-80 h-80 bg-sky-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 -left-20 w-80 h-80 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5 }}
        className="text-center mb-10 md:mb-14"
      >
        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-sky-600 bg-sky-50 border border-sky-100 mb-3">
          <Sparkles size={14} /> Technical Arsenal
        </span>
        <h1 className="text-3xl md:text-5xl font-extrabold text-slate-900 tracking-tight">
          Tools & <span className="text-sky-600">Technologies</span>
        </h1>
        <p className="text-slate-600 text-sm md:text-base mt-3 max-w-xl mx-auto">
          Here is the stack I leverage to engineer responsive, highly performant web applications.
        </p>
      </motion.div>

      {/* Filter Tabs */}
      <div className="flex justify-center items-center gap-2 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`relative px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-all duration-300 ${
              activeTab === cat ? 'text-white' : 'text-slate-600 hover:text-slate-900 bg-gray-100/80'
            }`}
          >
            {activeTab === cat && (
              <motion.div
                layoutId="activeTab"
                className="absolute inset-0 bg-sky-500 rounded-full -z-10"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            {cat}
          </button>
        ))}
      </div>

      {/* Grid Canvas */}
      <motion.div
        key={activeTab}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="flex flex-wrap justify-center gap-4 md:gap-6 max-w-5xl mx-auto"
      >
        {filteredSkills.map((skill) => (
          <SkillCard 
            key={skill.id} 
            skill={skill} 
            onClick={(item) => setSelectedSkill(item)} 
          />
        ))}
      </motion.div>

      {/* Interactive Detail Modal / Spotlight */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
            className="fixed inset-0 z-50 bg-slate-950/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-white rounded-3xl p-6 md:p-8 shadow-2xl border border-gray-100 text-left"
            >
              {/* Close Button */}
              <button
                onClick={() => setSelectedSkill(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600 transition-colors"
              >
                <X size={18} />
              </button>

              <div className="flex items-center gap-4 mb-4">
                <div className="p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <img src={selectedSkill.logo} alt={selectedSkill.name} className="w-12 h-12 object-contain" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-900">{selectedSkill.name}</h3>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-sky-50 text-sky-600 border border-sky-100">
                    {selectedSkill.category} • {selectedSkill.level}
                  </span>
                </div>
              </div>

              <p className="text-slate-600 text-sm leading-relaxed mb-6">
                {selectedSkill.desc}
              </p>

              <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center gap-3">
                <Terminal size={18} className="text-sky-500" />
                <span className="text-xs font-medium text-slate-700">Used in real-world projects in my portfolio.</span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Skills;