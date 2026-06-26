import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { FaJava, FaPython, FaJs, FaReact, FaHtml5, FaCss3Alt, FaNodeJs, FaGitAlt, FaGithub } from 'react-icons/fa';
import { SiCplusplus, SiTailwindcss, SiExpress, SiSpringboot, SiTensorflow, SiScikitlearn, SiPandas, SiNumpy, SiMongodb, SiMysql, SiPostman, SiGooglecolab } from 'react-icons/si';
import { RiBrainLine, RiCpuLine } from 'react-icons/ri';
import { GiBrain } from 'react-icons/gi';
import { VscCode } from 'react-icons/vsc';

const categories = ['All', 'Programming', 'Frontend', 'Backend', 'AI / ML', 'Database', 'Tools'];

const skillsData = [
  // Programming
  { name: 'Java', level: 92, category: 'Programming', icon: <FaJava className="text-[#E76F00]" /> },
  { name: 'Python', level: 88, category: 'Programming', icon: <FaPython className="text-[#3776AB]" /> },
  { name: 'JavaScript', level: 82, category: 'Programming', icon: <FaJs className="text-[#F7DF1E]" /> },
  
  // Frontend
  { name: 'React', level: 85, category: 'Frontend', icon: <FaReact className="text-[#61DAFB]" /> },
  { name: 'HTML5', level: 90, category: 'Frontend', icon: <FaHtml5 className="text-[#E34F26]" /> },
  { name: 'CSS3', level: 85, category: 'Frontend', icon: <FaCss3Alt className="text-[#1572B6]" /> },
  { name: 'Tailwind CSS', level: 88, category: 'Frontend', icon: <SiTailwindcss className="text-[#06B6D4]" /> },
  
  // Backend
  { name: 'Node.js', level: 80, category: 'Backend', icon: <FaNodeJs className="text-[#339933]" /> },
  { name: 'Express', level: 78, category: 'Backend', icon: <SiExpress className="text-white" /> },
  { name: 'Spring Boot', level: 86, category: 'Backend', icon: <SiSpringboot className="text-[#6DB33F]" /> },
  
  // AI / ML
  { name: 'Machine Learning', level: 88, category: 'AI / ML', icon: <RiCpuLine className="text-[#22D3EE]" /> },
  { name: 'Deep Learning', level: 80, category: 'AI / ML', icon: <GiBrain className="text-[#A855F7]" /> },
  { name: 'NLP', level: 83, category: 'AI / ML', icon: <RiBrainLine className="text-[#7C3AED]" /> },
  { name: 'TensorFlow', level: 78, category: 'AI / ML', icon: <SiTensorflow className="text-[#FF6F00]" /> },
  { name: 'Scikit-learn', level: 86, category: 'AI / ML', icon: <SiScikitlearn className="text-[#F7931E]" /> },
  { name: 'Pandas', level: 85, category: 'AI / ML', icon: <SiPandas className="text-[#150458]" /> },
  { name: 'NumPy', level: 85, category: 'AI / ML', icon: <SiNumpy className="text-[#013243]" /> },
  
  // Database
  { name: 'MongoDB', level: 80, category: 'Database', icon: <SiMongodb className="text-[#47A248]" /> },
  { name: 'MySQL', level: 82, category: 'Database', icon: <SiMysql className="text-[#4479A1]" /> },
  
  // Tools
  { name: 'Git', level: 85, category: 'Tools', icon: <FaGitAlt className="text-[#F05032]" /> },
  { name: 'GitHub', level: 90, category: 'Tools', icon: <FaGithub className="text-white" /> },
  { name: 'VS Code', level: 88, category: 'Tools', icon: <VscCode className="text-[#007ACC]" /> },
  { name: 'Postman', level: 80, category: 'Tools', icon: <SiPostman className="text-[#FF6C37]" /> },
  { name: 'Google Colab', level: 85, category: 'Tools', icon: <SiGooglecolab className="text-[#F9AB00]" /> }
];

const SkillCard = ({ skill }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.1 });

  return (
    <motion.div
      ref={cardRef}
      layout
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 rounded-2xl border border-white/5 relative overflow-hidden group"
    >
      {/* Glow Effect on Hover */}
      <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />

      <div className="flex items-center justify-between mb-4 z-10 relative">
        <div className="flex items-center space-x-3">
          <div className="text-2xl sm:text-3xl p-2 bg-white/5 rounded-xl group-hover:bg-white/10 group-hover:scale-105 transition-all">
            {skill.icon}
          </div>
          <h4 className="text-sm sm:text-base font-bold text-white tracking-wide">
            {skill.name}
          </h4>
        </div>
        <span className="text-xs sm:text-sm font-mono text-secondary font-bold">
          {skill.level}%
        </span>
      </div>

      {/* Progress Bar Container */}
      <div className="w-full h-1.5 bg-white/5 rounded-full overflow-hidden z-10 relative">
        <motion.div
          initial={{ width: 0 }}
          animate={isInView ? { width: `${skill.level}%` } : { width: 0 }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          className="h-full bg-gradient-to-r from-primary to-secondary rounded-full"
        />
      </div>
    </motion.div>
  );
};

const Skills = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const filteredSkills = activeCategory === 'All'
    ? skillsData
    : skillsData.filter((skill) => skill.category === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden bg-bg-dark/20"
    >
      <div className="max-w-7xl mx-auto z-10 relative">
        
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Technical <span className="text-secondary text-glow-secondary">Skills</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full"
          />
        </div>

        {/* Categories Tabs Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-2 mb-12"
        >
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-mono tracking-wider transition-all font-semibold ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-primary to-accent text-white shadow-[0_0_15px_rgba(168,85,247,0.4)]'
                  : 'bg-white/5 text-text-gray hover:bg-white/10 hover:text-white border border-white/5'
              }`}
            >
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <SkillCard key={skill.name} skill={skill} />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
