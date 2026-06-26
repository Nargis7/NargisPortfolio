import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiBriefcaseLine, RiCodeBoxLine, RiTrophyLine, RiTerminalLine, RiBrainLine } from 'react-icons/ri';

const experienceData = [
  {
    role: 'AI & Machine Learning Intern',
    company: 'Tata Steel Ltd',
    duration: 'June 2025 - July 2025',
    desc: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Analyzed learner training data to identify trends and generate actionable insights for the Learning & Development department.</li>
        <li>Utilized Microsoft Excel, including Pivot Tables, VLOOKUP/XLOOKUP, Conditional Formatting, Charts, and Power Query, to clean, analyze, and visualize large datasets.</li>
        <li>Built interactive dashboards and reports to monitor training outcomes and support data-driven decision-making.</li>
        <li>Improved data accuracy and reporting efficiency through structured data analysis and visualization techniques.</li>
      </ul>
    ),
    icon: <RiBrainLine className="text-secondary" />,
    type: 'Internship'
  },
  {
    role: 'Research Intern – Federated Learning',
    company: 'National Institute of Technology Jamshedpur',
    duration: 'May 2026 - Present',
    desc: (
      <ul className="list-disc pl-5 space-y-2">
        <li>At the National Institute of Technology Jamshedpur, I am currently immersed in a Federated Learning research project.</li>
        <li>My focus is on exploring decentralized machine learning and privacy-preserving AI, which are critical for the future of AI applications.</li>
        <li>I am gaining valuable hands-on experience in AI/ML research, experimentation, and performance evaluation, contributing to innovative solutions in distributed model training.</li>
      </ul>
    ),
    icon: <RiBriefcaseLine className="text-primary" />,
    type: 'Research'
  },
  {
    role: 'Frontend Developer',
    company: 'Swasthya Saarthi, HackHorizon Hackathon',
    duration: 'October 2024',
    desc: (
      <ul className="list-disc pl-5 space-y-2">
        <li>Achieved a <strong>Top 4</strong> finish among <strong>150+ teams</strong> at the <strong>Swasthya Saarthi HackHorizon Hackathon</strong>.</li>
        <li>Worked as a Frontend Developer, building responsive interfaces with <strong>React.js, Tailwind CSS, and JavaScript</strong>.</li>
        <li>Designed healthcare-focused user interfaces and integrated frontend components with backend APIs for seamless functionality.</li>
      </ul>
    ),
    icon: <RiTrophyLine className="text-amber-400" />,
    type: 'Hackathons'
  },
  {
    role: 'Competitive Programmer',
    company: 'LeetCode' ,
    duration: '2024 - Present',
    desc: 'Solved 80+ algorithmic and data structure problems',
    type: 'Competitions'
  }
];

const ExperienceCard = ({ exp, index, isLeft }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.3 });

  return (
    <div ref={cardRef} className="mb-20 relative w-full">
      {/* Center Timeline Node */}
      <div className="z-20 flex items-center bg-[#0d1429] border border-white/10 shadow-[0_0_15px_rgba(124,58,237,0.3)] w-12 h-12 rounded-full justify-center absolute left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 group">
        <div className="text-xl transition-transform duration-300 group-hover:scale-120">
          {exp.icon}
        </div>
      </div>

      {/* Card Content */}
      <motion.div
        initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
        animate={isInView ? { opacity: 1, x: 0 } : {}}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        className={`w-full lg:w-5/12 glass-panel p-6 rounded-3xl border border-white/5 shadow-xl relative text-left group hover:border-secondary/20 hover:shadow-secondary/5 transition-all duration-300 ${
          isLeft
            ? 'lg:mr-auto lg:pr-10'
            : 'lg:ml-auto lg:text-left lg:pl-10'
        }`}
      >
        {/* Decorative background hover lines */}
        <div className="absolute top-0 right-0 w-16 h-16 border-r border-t border-white/5 rounded-tr-3xl group-hover:border-secondary/20 transition-colors" />

        {/* Card tag */}
        <span className="text-[10px] sm:text-xs font-mono font-bold py-1 px-3 bg-white/5 border border-white/5 text-glow-secondary text-secondary rounded-full uppercase tracking-wider">
          {exp.type}
        </span>

        <h3 className="text-lg sm:text-xl font-bold text-white mt-3 font-sans group-hover:text-primary transition-colors">
          {exp.role}
        </h3>

        <div className="flex justify-between items-center text-xs font-semibold text-text-gray mt-1 font-mono uppercase tracking-wide">
          <span>{exp.company}</span>
          <span className="text-primary">{exp.duration}</span>
        </div>

        <p className="text-xs sm:text-sm text-text-gray mt-3 leading-relaxed">
          {exp.desc}
        </p>
      </motion.div>
    </div>
  );
};

const Experience = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="experience"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden bg-bg-dark/10"
    >
      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Professional <span className="text-primary text-glow-primary">Experience</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-linear-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Timeline Layout */}
        <div className="relative wrap overflow-hidden p-10 h-full">
          {/* Vertical line running through the center of timeline */}
          <div className="absolute border border-white/5 h-full left-6 lg:left-1/2 lg:-translate-x-1/2 top-0 pointer-events-none" />

          {/* Glowing dot track line */}
          <motion.div
            initial={{ height: 0 }}
            animate={isInView ? { height: '100%' } : {}}
            transition={{ duration: 2, ease: 'easeInOut' }}
            className="absolute bg-linear-to-b from-primary via-accent to-secondary w-0.5 left-15.75 lg:left-1/2 lg:-translate-x-1/2 top-0 shadow-[0_0_8px_#A855F7]"
          />

          {experienceData.map((exp, index) => (
            <ExperienceCard
              key={index}
              exp={exp}
              index={index}
              isLeft={index % 2 === 0}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Experience;
