// src/components/SkillCard.jsx
import React from 'react';
import { motion } from 'framer-motion';

const colorGlowMap = {
  orange: 'from-orange-500/20 text-orange-500 border-orange-500/30 hover:border-orange-500',
  blue: 'from-blue-500/20 text-blue-500 border-blue-500/30 hover:border-blue-500',
  yellow: 'from-yellow-500/20 text-yellow-500 border-yellow-500/30 hover:border-yellow-500',
  cyan: 'from-cyan-500/20 text-cyan-500 border-cyan-500/30 hover:border-cyan-500',
  teal: 'from-teal-500/20 text-teal-500 border-teal-500/30 hover:border-teal-500',
  black: 'from-slate-500/20 text-slate-900 dark:text-white border-slate-400/30 hover:border-slate-800',
  red: 'from-red-500/20 text-red-500 border-red-500/30 hover:border-red-500',
};

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 15 },
  visible: { 
    opacity: 1, 
    scale: 1, 
    y: 0,
    transition: { duration: 0.4, ease: [0.16, 1, 0.3, 1] }
  }
};

const SkillCard = ({ skill, onClick }) => {
  const activeColor = colorGlowMap[skill.color] || colorGlowMap.blue;

  return (
    <motion.div
      variants={cardVariants}
      whileHover={{ y: -6, scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick(skill)}
      className="relative group cursor-pointer w-28 h-32 md:w-36 md:h-40"
    >
      {/* Background Radial Glow */}
      <div 
        className={`absolute inset-0 rounded-2xl bg-gradient-to-b ${activeColor.split(' ')[0]} to-transparent opacity-0 group-hover:opacity-100 blur-xl transition-opacity duration-500`} 
      />

      {/* Main Card Element */}
      <div className={`relative w-full h-full p-4 rounded-2xl bg-white/80 backdrop-blur-md border border-sky-500 dark:border-sky-500 shadow-sm transition-all duration-300 flex flex-col items-center justify-center ${activeColor.split(' ').slice(2).join(' ')} group-hover:shadow-2xl`}>
        {/* Floating level tag */}
        <span className="absolute top-2.5 right-2.5 text-[9px] font-semibold uppercase tracking-wider px-1.5 py-0.5 rounded-full bg-slate-100 dark:bg-slate-800 text-white opacity-0 group-hover:opacity-100 transition-opacity">
          {skill.level || 'Tool'}
        </span>

        {/* Skill Logo */}
        <img 
          src={skill.logo} 
          alt={skill.name} 
          className="w-10 h-10 md:w-14 md:h-14 object-contain mb-2.5 group-hover:scale-110 transition-transform duration-300"
        />

        {/* Skill Title */}
        <span className="text-xs md:text-sm font-bold text-slate-800 tracking-tight">
          {skill.name}
        </span>
      </div>
    </motion.div>
  );
};

export default SkillCard;