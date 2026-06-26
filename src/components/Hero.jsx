import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { FaGithub, FaLinkedinIn, FaJava, FaPython, FaReact, FaNodeJs } from 'react-icons/fa';
import { FiMail } from 'react-icons/fi';
import { SiLeetcode, SiSpringboot, SiMongodb, SiTensorflow, SiScikitlearn } from 'react-icons/si';
import { RiCpuLine, RiBrainLine } from 'react-icons/ri';
import profileImg from '../assets/profile.jpg';

const titles = [
  "AI & ML Enthusiast",
  "Generative AI Explorer",
  "Spring Boot Developer",
  "Problem Solver"
];

const floatingTechs = [
  { name: 'Java', icon: <FaJava className="text-[#E76F00]" />, top: '8%', left: '10%', delay: 0 },
  { name: 'Python', icon: <FaPython className="text-[#3776AB]" />, top: '2%', right: '15%', delay: 1 },
  { name: 'React', icon: <FaReact className="text-[#61DAFB]" />, top: '45%', right: '-8%', delay: 2 },
  { name: 'Spring Boot', icon: <SiSpringboot className="text-[#6DB33F]" />, bottom: '10%', right: '12%', delay: 0.5 },
  { name: 'Node.js', icon: <FaNodeJs className="text-[#339933]" />, bottom: '15%', left: '8%', delay: 1.5 },
  { name: 'TensorFlow', icon: <SiTensorflow className="text-[#FF6F00]" />, top: '30%', left: '-10%', delay: 2.5 },
  { name: 'Scikit-learn', icon: <SiScikitlearn className="text-[#F7931E]" />, bottom: '38%', left: '-5%', delay: 3 },
  { name: 'NLP', icon: <RiBrainLine className="text-[#22D3EE]" />, top: '22%', right: '-3%', delay: 1.8 },
  { name: 'Generative AI', icon: <RiCpuLine className="text-[#A855F7]" />, bottom: '-10%', left: '42%', delay: 0.8 }
];

const Hero = () => {
  const [currentTitleIndex, setCurrentTitleIndex] = useState(0);
  const [typedText, setTypedText] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(100);

  // 3D Tilt Ref
  const rightSideRef = useRef(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });

  // Typewriter effect
  useEffect(() => {
    let timer;
    const fullText = titles[currentTitleIndex];

    if (isDeleting) {
      // Deleting text
      timer = setTimeout(() => {
        setTypedText((prev) => prev.slice(0, -1));
        setTypingSpeed(40);
      }, typingSpeed);
    } else {
      // Typing text
      timer = setTimeout(() => {
        setTypedText((prev) => fullText.slice(0, prev.length + 1));
        setTypingSpeed(80);
      }, typingSpeed);
    }

    // Transition state checks
    if (!isDeleting && typedText === fullText) {
      timer = setTimeout(() => setIsDeleting(true), 1500); // Wait at end of string
    } else if (isDeleting && typedText === '') {
      setIsDeleting(false);
      setCurrentTitleIndex((prev) => (prev + 1) % titles.length);
      setTypingSpeed(300); // Break before typing next
    }

    return () => clearTimeout(timer);
  }, [typedText, isDeleting, currentTitleIndex, typingSpeed]);

  // Handle 3D Mouse Tilt
  const handleMouseMove = (e) => {
    const el = rightSideRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    
    // Normalize coordinates (max rotation: 10 degrees)
    const tiltX = (x / (rect.width / 2)) * 10;
    const tiltY = -(y / (rect.height / 2)) * 10;

    setTilt({ x: tiltX, y: tiltY });
  };

  const handleMouseLeave = () => {
    setTilt({ x: 0, y: 0 });
  };

  const scrollToSection = (e, href) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden pt-20 px-6 md:px-12"
    >
      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-12 md:py-20 z-10">
        
        {/* Left Side: Professional Text & Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center text-left space-y-6">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center space-x-2 bg-primary/10 border border-primary/20 rounded-full px-4 py-1.5 w-fit"
          >
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse shadow-[0_0_10px_rgba(34,211,238,1)]" />
            <span className="text-xs font-mono tracking-wider text-secondary uppercase font-semibold">
              Available for Opportunities
            </span>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-2"
          >
            <h3 className="text-lg md:text-xl font-mono text-text-gray tracking-wide">
              Hello, I'm
            </h3>
            <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white tracking-tight">
              Nargis Perween
            </h1>
            
            {/* Animated Typing Role */}
            <div className="h-12 md:h-16 flex items-center">
              <p className="text-xl sm:text-2xl md:text-3xl font-mono font-bold text-transparent bg-clip-text bg-gradient-to-r from-primary via-accent to-secondary">
                {typedText}
                <span className="text-secondary animate-pulse ml-0.5">|</span>
              </p>
            </div>
          </motion.div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-text-gray text-base md:text-lg max-w-xl leading-relaxed"
          >
            Passionate about Artificial Intelligence, Machine Learning, and Software Development, with a growing focus on Generative AI. Skilled in Java, Spring Boot, and Data Structures & Algorithms, I enjoy building intelligent, scalable applications while continuously learning and exploring emerging technologies.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-wrap gap-4 pt-4"
          >
            <a
              href="./resume.pdf"
              download="Nargis_Perween_Resume.pdf"
              className="px-6 py-3.5 bg-gradient-to-r from-primary to-accent rounded-lg text-white font-semibold text-sm tracking-wide glow-btn-primary"
            >
              Download Resume
            </a>
            <a
              href="#projects"
              onClick={(e) => scrollToSection(e, '#projects')}
              className="px-6 py-3.5 bg-transparent rounded-lg text-white font-semibold text-sm tracking-wide glow-btn-secondary"
            >
              View Projects
            </a>
            <a
              href="#contact"
              onClick={(e) => scrollToSection(e, '#contact')}
              className="px-6 py-3.5 bg-white/5 border border-white/10 hover:bg-white/10 rounded-lg text-white font-semibold text-sm tracking-wide transition-all"
            >
              Contact Me
            </a>
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
            className="flex items-center space-x-4 pt-6"
          >
            {[
              { icon: <FaGithub />, link: 'https://github.com/nargis7', label: 'GitHub' },
              { icon: <FaLinkedinIn />, link: 'https://www.linkedin.com/in/nargis-perween-511bab27b/', label: 'LinkedIn' },
              { icon: <FiMail />, link: 'mailto:nargisperween919@gmail.com', label: 'Email' },
              { icon: <SiLeetcode />, link: 'https://leetcode.com/u/nargis7/', label: 'LeetCode' }
            ].map((soc, i) => (
              <a
                key={i}
                href={soc.link}
                target="_blank"
                rel="noreferrer"
                aria-label={soc.label}
                className="w-11 h-11 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:border-secondary/40 hover:bg-secondary/10 hover:text-secondary text-white text-lg transition-all"
              >
                {soc.icon}
              </a>
            ))}
          </motion.div>
        </div>

        {/* Right Side: Glowing Circle Frame with profile photo & Floating Tech Badges */}
        <div className="lg:col-span-5 flex justify-center items-center relative mt-12 lg:mt-0">
          <motion.div
            ref={rightSideRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{
              transform: `perspective(1000px) rotateX(${tilt.y}deg) rotateY(${tilt.x}deg)`,
              transition: 'transform 0.2s cubic-bezier(0.25, 1, 0.5, 1)'
            }}
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative w-[280px] h-[280px] sm:w-[360px] sm:h-[360px] flex justify-center items-center select-none"
          >
            {/* Soft Ambient Purple Glow behind frame */}
            <div className="absolute inset-0 rounded-full bg-accent/20 filter blur-[40px] animate-pulse-glow" />

            {/* Rotating Outer Gradient Ring */}
            <div className="absolute inset-[-15px] rounded-full bg-gradient-to-r from-primary via-accent to-secondary animate-spin-slow opacity-60" style={{ animationDuration: '25s' }} />

            {/* Pulsing Neon Inner Circle */}
            <div className="absolute inset-[-6px] rounded-full border border-secondary shadow-[0_0_20px_rgba(34,211,238,0.5)] animate-pulse" />

            {/* Photo Container */}
            <div className="relative w-full h-full rounded-full overflow-hidden border-[4px] border-bg-dark z-10 bg-bg-dark flex justify-center items-center shadow-[0_10px_50px_rgba(0,0,0,0.8)]">
              {/* Profile Image - strictly circular, fallback gradient if file not found */}
              <img
                src={profileImg}
                alt="Nargis Perween Profile"
                className="w-full h-full object-cover rounded-full"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              
              {/* Fallback component in case user hasn't replaced profile.jpg yet */}
              <div 
                className="hidden w-full h-full rounded-full bg-gradient-to-br from-primary/30 via-accent/30 to-secondary/30 flex-col items-center justify-center text-center p-6 text-white font-mono"
              >
                <RiCpuLine className="text-5xl text-secondary animate-bounce mb-3" />
                <span className="text-sm font-semibold">Upload Photo</span>
                <span className="text-[10px] text-text-gray mt-1">Replace src/assets/profile.jpg</span>
              </div>
            </div>

            {/* Floating Particle Stars around circular image */}
            <div className="absolute inset-0 pointer-events-none z-20">
              <div className="absolute w-1.5 h-1.5 rounded-full bg-white top-1/4 left-0 animate-ping" style={{ animationDuration: '3s' }} />
              <div className="absolute w-1 h-1 rounded-full bg-secondary bottom-1/3 right-4 animate-ping" style={{ animationDuration: '4s' }} />
              <div className="absolute w-2 h-2 rounded-full bg-primary top-10 right-1/4 animate-ping" style={{ animationDuration: '5s' }} />
            </div>
          </motion.div>

          {/* Floating Technology Cards (absolute relative to container) */}
          {floatingTechs.map((tech, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1 + tech.delay }}
              className="absolute z-20 glass-card py-2 px-3 sm:px-4 rounded-xl flex items-center space-x-2 text-xs sm:text-sm font-semibold select-none pointer-events-auto border border-white/5 shadow-md shadow-black/30 animate-float-slow"
              style={{
                top: tech.top,
                bottom: tech.bottom,
                left: tech.left,
                right: tech.right,
                animationDelay: `${tech.delay}s`,
                animationDuration: `${5 + (i % 3) * 2}s`
              }}
            >
              <div className="text-base sm:text-lg">{tech.icon}</div>
              <span className="text-white font-mono">{tech.name}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Hero;
