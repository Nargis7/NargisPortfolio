import React from 'react';
import CustomCursor from './components/CustomCursor';
import FuturisticBackground from './components/FuturisticBackground';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Certificates from './components/Certificates';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <div className="relative min-h-screen text-white bg-bg-dark font-sans selection:bg-primary/30 selection:text-white">
      {/* 1. Futuristic Cursor & Background */}
      <CustomCursor />
      <FuturisticBackground />

      {/* 2. Sticky Navbar */}
      <Navbar />

      {/* 3. Main Sections Layout */}
      <main className="relative z-10">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Education />
        <Certificates />
        <Contact />
      </main>

      {/* 4. Footer */}
      <Footer />
    </div>
  );
}

export default App;
