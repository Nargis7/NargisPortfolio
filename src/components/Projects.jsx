import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa';
import { RiCpuLine, RiBrainLine, RiHeartPulseLine, RiMessage2Line } from 'react-icons/ri';

const projectsData = [
  {
    title: 'Heart Disease Prediction',
    category: 'AI / ML',
    tech: ['Python', 'Machine Learning', 'KNN', 'Scikit-learn'],
    description: 'Predict heart disease using patient medical information. Built clean data pipelines and optimized classifier accuracy using grid search hyperparameter tuning.',
    github: 'https://github.com/Nargis7/Heart-disease.git',
    demo: 'https://demo.com',
    icon: <RiHeartPulseLine className="text-red-400 text-5xl animate-pulse" />,
    gradient: 'from-[#EC4899]/20 via-[#F43F5E]/10 to-transparent'
  },
  {
    title: 'AI Interview Planner',
    category: 'Web & AI',
    tech: ['React', 'Node.js', 'MongoDB', 'Gemini API', 'JWT Authentication'],
    description: 'Enables users to upload resume, analyzes resume keywords, and generates a personalized interview roadmap containing customized behavioral/technical questions with an preparation dashboard.',
    github: 'https://github.com/Nargis7/GenAi-Project.git',
    demo: 'https://demo.com',
    icon: <RiMessage2Line className="text-[#22D3EE] text-5xl" />,
    gradient: 'from-[#22D3EE]/20 via-[#0EA5E9]/10 to-transparent'
  },
  // {
  //   title: 'NLP Text Preprocessing',
  //   category: 'NLP',
  //   tech: ['Python', 'NLTK', 'Pandas', 'Google Colab'],
  //   description: 'A pre-processing pipeline for text classification. Automates NLP workflows: Tokenization, Stopword Removal, Stemming, Lemmatization, and Text Cleaning for structured model ingest.',
  //   github: 'https://github.com',
  //   demo: 'https://demo.com',
  //   icon: <RiBrainLine className="text-[#A855F7] text-5xl" />,
  //   gradient: 'from-[#A855F7]/20 via-[#7C3AED]/10 to-transparent'
  // },
  // {
  //   title: 'Federated Learning Framework',
  //   category: 'AI / ML',
  //   tech: ['Python', 'PyTorch', 'Google Colab'],
  //   description: 'A privacy-preserving distributed machine learning framework. Enables edge devices to train collaborative models locally and aggregate parameters securely without exposing source data.',
  //   github: 'https://github.com',
  //   demo: 'https://demo.com',
  //   icon: <RiCpuLine className="text-emerald-400 text-5xl" />,
  //   gradient: 'from-emerald-500/20 via-teal-500/10 to-transparent'
  // }
];

const ProjectCard = ({ project, index }) => {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [hovered, setHovered] = useState(false);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  const handleMouseMove = (e) => {
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Max rotation 12deg
    const tiltX = (x / (rect.width / 2)) * 12;
    const tiltY = -(y / (rect.height / 2)) * 12;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
    setHovered(false);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onMouseEnter={() => setHovered(true)}
      style={{
        transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg) scale(${hovered ? 1.02 : 1})`,
        transition: hovered ? 'transform 0.05s linear' : 'transform 0.4s ease-out'
      }}
      className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow-xl flex flex-col h-full group"
    >
      {/* 1. Interactive Graphic Placeholder */}
      <div className={`relative h-48 w-full bg-gradient-to-br ${project.gradient} flex items-center justify-center border-b border-white/5 overflow-hidden`}>
        {/* Animated Cyber Grid */}
        <div className="absolute inset-0 blueprint-grid opacity-15" />
        
        {/* Floating tech background nodes */}
        <div className={`absolute w-32 h-32 rounded-full filter blur-xl opacity-30 transition-all duration-700 ${hovered ? 'scale-125 opacity-50' : 'scale-100'}`} style={{ backgroundColor: 'currentColor' }} />

        {/* Scaled Icon */}
        <div className={`transform transition-all duration-500 z-10 ${hovered ? 'scale-120 rotate-3 text-white' : 'scale-100 text-white/80'}`}>
          {project.icon}
        </div>

        {/* Project Tag */}
        <div className="absolute top-4 left-4 py-1 px-3 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-[10px] sm:text-xs font-mono font-bold tracking-wider text-secondary uppercase">
          {project.category}
        </div>
      </div>

      {/* 2. Content */}
      <div className="p-6 sm:p-8 flex flex-col flex-grow text-left space-y-4">
        <h3 className="text-xl sm:text-2xl font-bold text-white tracking-wide group-hover:text-secondary transition-colors font-sans">
          {project.title}
        </h3>

        <p className="text-sm text-text-gray leading-relaxed flex-grow">
          {project.description}
        </p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-1.5 pt-2">
          {project.tech.map((t, idx) => (
            <span
              key={idx}
              className="text-[10px] sm:text-xs font-mono py-1 px-2.5 rounded-md bg-white/5 border border-white/5 text-glow-primary text-primary"
            >
              {t}
            </span>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex items-center space-x-3 pt-4 border-t border-white/5">
          <a
            href={project.github}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2 py-2 px-4 rounded-xl bg-white/5 hover:bg-white/10 text-white border border-white/10 text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95"
          >
            <FaGithub />
            <span>GitHub</span>
          </a>
          <a
            href={project.demo}
            target="_blank"
            rel="noreferrer"
            className="flex items-center space-x-2 py-2 px-4 rounded-xl bg-gradient-to-r from-primary to-accent text-white text-xs sm:text-sm font-semibold transition-all hover:scale-105 active:scale-95 glow-btn-primary"
          >
            <FaExternalLinkAlt className="text-[10px] sm:text-xs" />
            <span>Live Demo</span>
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const Projects = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Visual background lights */}
      <div className="absolute top-1/2 left-[-10%] w-[300px] h-[300px] rounded-full bg-primary/5 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-10 right-[-10%] w-[400px] h-[400px] rounded-full bg-secondary/5 blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Featured <span className="text-primary text-glow-primary">Projects</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {projectsData.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
