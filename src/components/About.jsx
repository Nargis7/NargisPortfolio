import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';

// Count-Up Animation Component
const StatCounter = ({ value, label, duration = 2000 }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });

  useEffect(() => {
    if (!isInView) return;

    let start = 0;
    // Extract numerical value from string (e.g., "15+" -> 15)
    const end = parseInt(value, 10);
    if (isNaN(end)) return;

    const totalFrames = Math.round(duration / 16.7); // ~60fps
    let frame = 0;

    const counter = () => {
      frame++;
      const progress = frame / totalFrames;
      // Ease out quad formula
      const currentCount = Math.round(end * (1 - (1 - progress) * (1 - progress)));
      
      setCount(currentCount);

      if (frame < totalFrames) {
        requestAnimationFrame(counter);
      } else {
        setCount(end);
      }
    };

    requestAnimationFrame(counter);
  }, [isInView, value, duration]);

  // Keep suffix like '+' if present
  const suffix = value.replace(/[0-9]/g, '');

  return (
    <div ref={ref} className="glass-card p-6 rounded-2xl border border-white/5 flex flex-col justify-center items-center text-center relative overflow-hidden group">
      {/* Background glow hover */}
      <div className="absolute inset-0 bg-linear-to-br from-primary/5 to-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      <span className="text-3xl sm:text-4xl font-extrabold text-transparent bg-clip-text bg-linear-to-r from-secondary to-primary font-mono text-glow-secondary">
        {count}
        {suffix}
      </span>
      <span className="text-xs sm:text-sm text-text-gray mt-2 font-mono tracking-wider uppercase font-semibold">
        {label}
      </span>
    </div>
  );
};

const About = () => {
  const containerRef = useRef(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.15 });

  // const timelineEvents = [
  //   {
  //     year: '2025 - Present',
  //     title: 'AI & ML Specialization',
  //     desc: 'Focusing on Generative AI, Large Language Models, Deep NLP architectures, and PyTorch frameworks.'
  //   },
  //   {
  //     year: '2023 - 2024',
  //     title: 'Java Full Stack Development',
  //     desc: 'Architecting robust, secure distributed systems and backend APIs using Spring Boot, Hibernate, and React.'
  //   },
  //   {
  //     year: '2022',
  //     title: 'Hackathons & Coding Competitions',
  //     desc: 'Solved complex algorithmic problems, built rapid prototypes under strict constraints, and worked in agile team setups.'
  //   }
  // ];

  return (
    <section
      id="about"
      ref={containerRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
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
            About <span className="text-primary text-glow-primary">Me</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-linear-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Main Grid Content */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Summary Card */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="lg:col-span-7 glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-2xl relative"
          >
            {/* Top right design corner */}
            <div className="absolute top-0 right-0 w-24 h-24 border-r border-t border-secondary/20 rounded-tr-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-0 w-24 h-24 border-l border-b border-primary/20 rounded-bl-3xl pointer-events-none" />

            <h3 className="text-xl md:text-2xl font-semibold text-white mb-6 flex items-center font-mono">
              <span className="text-secondary mr-2">&gt;</span> Professional Summary
            </h3>
            
            <div className="space-y-6 text-text-gray text-base md:text-lg leading-relaxed">
              <p>
                Hello! I am <strong className="text-white">Nargis Perween</strong>, a Computer Science student passionate about Artificial Intelligence, Machine Learning, and Generative AI. I enjoy exploring how technology can solve real-world problems and turning ideas into practical, impactful projects.
              </p>
              <p>
               I have a strong foundation in Java, Spring Boot, React.js, JavaScript, HTML, CSS, and Data Structures & Algorithms. I enjoy developing responsive web applications, designing efficient backend systems, and writing clean, maintainable code.
              </p>
              <p>
                I believe technology is all about continuous learning and innovation, and I'm always looking forward to building meaningful solutions that make a positive impact while growing as a developer.
              </p>
            </div>
          </motion.div>

          {/* Right: Stats and Micro Timeline */}
          <div className="lg:col-span-5 flex flex-col space-y-8">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              <StatCounter value="10+" label="Projects Built" />
              <StatCounter value="20+" label="Certificates" />
              <StatCounter value="5+" label="Hackathons" />
              <StatCounter value="5+" label="Coding Contests" />
              <StatCounter value="10+" label="Tech Learned" className="col-span-2 sm:col-span-1 lg:col-span-2" />
            </div>


          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
