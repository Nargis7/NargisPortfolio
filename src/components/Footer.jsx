import React, { useState, useEffect } from 'react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa';
import { FiMail, FiArrowUp } from 'react-icons/fi';
import { SiLeetcode } from 'react-icons/si';

const Footer = () => {
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Monitor scroll height to show back-to-top button
  useEffect(() => {
    const checkScrollHeight = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };

    window.addEventListener('scroll', checkScrollHeight);
    return () => window.removeEventListener('scroll', checkScrollHeight);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  };

  return (
    <footer className="w-full relative z-10 py-12 px-6 md:px-12 border-t border-white/5 bg-[#070b17]/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Left Side: Copyright */}
        <div className="text-sm font-mono text-text-gray tracking-wider order-3 md:order-1 text-center md:text-left">
          &copy; {new Date().getFullYear()} Nargis Perween. All Rights Reserved.
        </div>

        {/* Center: Animated Logo */}
        <div className="order-1 md:order-2">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              scrollToTop();
            }}
            className="text-xl font-bold tracking-widest font-mono text-white flex items-center hover:scale-105 transition-transform"
          >
            <span className="text-primary font-extrabold">&lt;</span>
            <span className="mx-1 hover:text-glow-primary">NP</span>
            <span className="text-secondary font-extrabold">/&gt;</span>
          </a>
        </div>

        {/* Right Side: Social links */}
        <div className="flex items-center space-x-4 order-2 md:order-3">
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
              className="w-9 h-9 flex items-center justify-center rounded-lg bg-white/5 border border-white/10 hover:border-secondary/40 hover:bg-secondary/10 hover:text-secondary text-white text-base transition-all"
            >
              {soc.icon}
            </a>
          ))}
        </div>
      </div>

      {/* Back to Top floating button */}
      {showScrollTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-50 w-11 h-11 rounded-xl bg-gradient-to-r from-primary to-accent border border-white/5 text-white flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.4)] hover:shadow-[0_0_25px_rgba(34,211,238,0.7)] hover:scale-105 active:scale-95 transition-all cursor-pointer animate-bounce"
          aria-label="Back to top"
        >
          <FiArrowUp className="text-lg" />
        </button>
      )}
    </footer>
  );
};

export default Footer;
