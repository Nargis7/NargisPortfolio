import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { RiGovernmentLine, RiBookOpenLine, RiCalendarLine } from 'react-icons/ri';

const educationData = [
  {
    degree: 'Bachelor of Technology (B.Tech) in Computer Science & Engineering',
    institution: 'ARKA JAIN UNIVERSITY, Jamshedpur, India',
    duration: '2023 - 2027',
    cgpa: '8.74 / 10.0',
    details: [
      'Specialized coursework: Machine Learning, Artificial Intelligence, Data Structures & Algorithms, Database Management Systems, Natural Language Processing, Operating Systems, Computer Networks.',
      'Actively participating in hackathons and coding competitions.',
    ]
  },
  {
    degree: 'Senior Secondary Education (Class XII)',
    institution: 'KARIM CITY COLLEGE, Jamshedpur, India',
    duration: '2020 - 2022',
    cgpa: '84%',
    details: [
      'Concentration in Physics, Chemistry, Mathematics, and Computer Science.',
    ]
  }
];

const EducationCard = ({ edu, index }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      animate={isInView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      className="relative pl-8 sm:pl-12 border-l border-white/10 group text-left"
    >
      {/* Timeline Bullet Node */}
      <span className="absolute -left-[17px] top-1.5 w-8 h-8 rounded-full bg-[#0d1429] border border-white/10 flex items-center justify-center text-sm text-secondary transition-all duration-300 group-hover:border-secondary group-hover:shadow-[0_0_15px_rgba(34,211,238,0.5)] group-hover:text-glow-secondary">
        <RiBookOpenLine />
      </span>

      <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-white/5 shadow-xl transition-all duration-300 hover:border-primary/20 group-hover:shadow-primary/5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4">
          <h3 className="text-lg sm:text-xl font-bold text-white font-sans group-hover:text-secondary transition-colors">
            {edu.degree}
          </h3>
          <span className="inline-flex items-center space-x-1.5 text-xs font-mono py-1 px-3 bg-primary/10 border border-primary/20 text-glow-primary text-primary rounded-full w-fit">
            <RiCalendarLine className="text-[10px]" />
            <span>{edu.duration}</span>
          </span>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 text-sm font-semibold font-mono uppercase tracking-wider mb-4">
          <span className="text-text-gray flex items-center gap-1.5">
            <RiGovernmentLine className="text-secondary text-base" /> {edu.institution}
          </span>
          <span className="text-secondary font-bold">
            Grade: {edu.cgpa}
          </span>
        </div>

        <ul className="space-y-2 text-xs sm:text-sm text-text-gray list-disc pl-4 leading-relaxed">
          {edu.details.map((detail, idx) => (
            <li key={idx}>{detail}</li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
};

const Education = () => {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="education"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute top-1/3 right-[-10%] w-[300px] h-[300px] rounded-full bg-accent/5 blur-[120px] pointer-events-none" />

      <div className="max-w-4xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Academic <span className="text-secondary text-glow-secondary">History</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full"
          />
        </div>

        {/* Education Timeline */}
        <div className="space-y-12 relative ml-4 sm:ml-6">
          {educationData.map((edu, index) => (
            <EducationCard key={index} edu={edu} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
