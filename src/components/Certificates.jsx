import React, { useState, useRef } from 'react';
import { motion, AnimatePresence, useInView } from 'framer-motion';
import { RiAwardLine, RiCloseLine, RiLinksLine, RiShieldCheckLine } from 'react-icons/ri';

const certificatesData = [
  {
    title: 'Gen AI Exchange Hackathon',
    issuer: 'Google Cloud / Hack2skill',
    date: 'January 2026',
    credentialId: '2025H2S08GH-P901427',
    verifyUrl: 'https://cloud.google.com',
    skills: ['AI Prototyping', 'Misinformation Detection', 'Prototype Development', 'Generative AI'],
    imageUrl: '/certificates/gen-ai-exchange.jpg',
    gradient: 'from-blue-500/30 to-sky-400/10'
  },
  {
    title: 'Data Analytics Job Simulation',
    issuer: 'Deloitte / Forage',
    date: 'June 2026',
    credentialId: 'DOL-DAJS-0626',
    verifyUrl: 'https://www.forage.co',
    skills: ['Data Analysis', 'Forensic Technology', 'Business Intelligence', 'Reporting'],
    imageUrl: '/certificates/deloitte-data-analytics.jpg',
    gradient: 'from-cyan-500/30 to-blue-500/10'
  },
  {
    title: 'Google Cloud Study Jams: Generative AI',
    issuer: 'GDSC / Google Developer Student Clubs',
    date: 'October 2023',
    credentialId: 'AJU/GDSC/CC/2023/GCSJ/0068',
    verifyUrl: 'https://developers.google.com',
    skills: ['Generative AI', 'Google Cloud Fundamentals', 'AI Workflow', 'Cloud Computing'],
    imageUrl: '/certificates/google-cloud-study-jams.jpg',
    gradient: 'from-[#F59E0B]/30 to-[#EF4444]/10'
  },
  {
    title: 'Software Engineering: UML Modeling',
    issuer: 'HKUST / Coursera',
    date: 'February 2025',
    credentialId: 'COUR-UML-2025',
    verifyUrl: 'https://coursera.org',
    skills: ['UML Modeling', 'Software Design', 'Requirements Analysis', 'System Architecture'],
    imageUrl: '/certificates/uml-modeling.jpg',
    gradient: 'from-slate-500/30 to-slate-300/10'
  },
  {
    title: 'Machine Learning for Engineering & Science',
    issuer: 'NPTEL / IIT Madras',
    date: 'April 2026',
    credentialId: 'NPTEL26CS76S356900208',
    verifyUrl: 'https://nptel.ac.in',
    skills: ['Machine Learning', 'Engineering Applications', 'Proctored Exam', 'Assignment Completion'],
    imageUrl: '/certificates/nptel-machine-learning.jpg',
    gradient: 'from-emerald-500/30 to-lime-400/10'
  },
  {
    title: 'What Is Generative AI?',
    issuer: 'LinkedIn Learning',
    date: 'June 2026',
    credentialId: 'LIL-GAI-0626',
    verifyUrl: 'https://linkedin.com/learning',
    skills: ['Generative AI Tools', 'Artificial Intelligence', 'AI Concepts'],
    imageUrl: '/certificates/linkedin-generative-ai.jpg',
    gradient: 'from-sky-500/30 to-indigo-500/10'
  },
  {
    title: 'Front-End Software Engineering Simulation',
    issuer: 'Skyscanner / Forage',
    date: 'May 2026',
    credentialId: 'FOR-FEJS-0526',
    verifyUrl: 'https://www.forage.co',
    skills: ['Frontend Development', 'React App Building', 'UI Implementation', 'Software Simulation'],
    imageUrl: '/certificates/skyscanner-frontend.jpg',
    gradient: 'from-blue-700/30 to-cyan-400/10'
  }
];

const CertificateCard = ({ cert, index, onSelect }) => {
  const cardRef = useRef(null);
  const isInView = useInView(cardRef, { once: true, amount: 0.2 });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={isInView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      whileHover={{ y: -6 }}
      onClick={() => onSelect(cert)}
      className="glass-panel p-6 rounded-3xl border border-white/5 shadow-lg relative overflow-hidden group cursor-pointer text-left hover:border-secondary/20 hover:shadow-secondary/5 transition-all duration-300 flex flex-col justify-between h-full"
    >
      {/* Visual background badge */}
      <div className={`absolute top-0 right-0 w-24 h-24 bg-linear-to-bl ${cert.gradient} rounded-bl-full opacity-20 filter blur-lg transition-transform duration-500 group-hover:scale-150`} />

      <div className="space-y-4">
        {/* Certificate Icon Badge */}
        <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center text-2xl text-secondary group-hover:bg-secondary/10 group-hover:text-glow-secondary transition-all">
          <RiAwardLine />
        </div>

        <div className="space-y-1">
          <h3 className="text-base sm:text-lg font-bold text-white leading-snug group-hover:text-primary transition-colors font-sans">
            {cert.title}
          </h3>
          <p className="text-xs sm:text-sm text-text-gray font-semibold font-mono">
            {cert.issuer}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between mt-6 pt-4 border-t border-white/5 text-xs">
        <span className="text-text-gray font-mono">{cert.date}</span>
        <span className="text-secondary font-semibold font-mono tracking-wider group-hover:underline flex items-center gap-1">
          View Credentials &rarr;
        </span>
      </div>
    </motion.div>
  );
};

const Certificates = () => {
  const [selectedCert, setSelectedCert] = useState(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  return (
    <section
      id="certificates"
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
            Licenses & <span className="text-primary text-glow-primary">Certifications</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-linear-to-r from-primary to-secondary rounded-full"
          />
        </div>

        {/* Certificates Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {certificatesData.map((cert, index) => (
            <CertificateCard
              key={cert.title}
              cert={cert}
              index={index}
              onSelect={setSelectedCert}
            />
          ))}
        </div>
      </div>

      {/* Popup Preview Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
            onClick={() => setSelectedCert(null)}
          >
            <motion.div
              initial={{ scale: 0.9, y: 20, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              exit={{ scale: 0.9, y: 20, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="w-full max-w-lg glass-panel border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden text-left"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Banner decoration */}
              <div className={`absolute top-0 left-0 w-full h-2.5 bg-linear-to-r from-primary to-secondary`} />

              {/* Close Button */}
              <button
                onClick={() => setSelectedCert(null)}
                className="absolute top-4 right-4 text-2xl text-text-gray hover:text-white p-1 rounded-full hover:bg-white/5 transition-colors"
                aria-label="Close modal"
              >
                <RiCloseLine />
              </button>

              <div className="space-y-6 mt-4">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-start sm:space-x-4 gap-4">
                  {selectedCert.imageUrl ? (
                    <div className="w-full sm:w-80 h-72 sm:h-80 rounded-3xl overflow-hidden border border-white/10 bg-bg-dark/70">
                      <img
                        src={selectedCert.imageUrl}
                        alt={`${selectedCert.title} certificate`}
                        className="w-full h-full object-contain"
                      />
                    </div>
                  ) : (
                    <div className="w-14 h-14 rounded-2xl bg-linear-to-br from-primary/20 to-secondary/20 flex items-center justify-center text-3xl text-secondary border border-white/5">
                      <RiAwardLine />
                    </div>
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-white leading-tight font-sans">
                      {selectedCert.title}
                    </h3>
                    <p className="text-sm text-secondary font-semibold font-mono mt-1">
                      {selectedCert.issuer}
                    </p>
                  </div>
                </div>

                {/* Details Section */}
                <div className="grid grid-cols-2 gap-4 bg-white/5 border border-white/5 rounded-2xl p-4 text-xs sm:text-sm font-mono">
                  <div>
                    <span className="text-text-gray block uppercase text-[10px] tracking-wider mb-1 font-semibold">Issue Date</span>
                    <span className="text-white font-medium">{selectedCert.date}</span>
                  </div>
                  <div>
                    <span className="text-text-gray block uppercase text-[10px] tracking-wider mb-1 font-semibold">Credential ID</span>
                    <span className="text-white font-medium">{selectedCert.credentialId}</span>
                  </div>
                </div>

                {/* Verified Skills */}
                <div>
                  <h4 className="text-xs uppercase font-mono tracking-wider text-text-gray font-semibold mb-3 flex items-center gap-1.5">
                    <RiShieldCheckLine className="text-secondary text-sm" /> Verified Skills
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {selectedCert.skills.map((skill, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] sm:text-xs font-semibold py-1 px-3 rounded-lg bg-white/5 border border-white/5 text-glow-primary text-primary"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Action buttons */}
                <div className="pt-2 border-t border-white/5 flex flex-col sm:flex-row gap-3">
                  <a
                    href={selectedCert.verifyUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="flex-1 flex items-center justify-center space-x-2 py-3 rounded-xl bg-linear-to-r from-primary to-accent text-white text-sm font-semibold hover:scale-102 active:scale-98 transition-all glow-btn-primary"
                  >
                    <RiLinksLine />
                    <span>Verify Credential</span>
                  </a>
                  <button
                    onClick={() => setSelectedCert(null)}
                    className="flex-1 py-3 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white text-sm font-semibold hover:scale-102 active:scale-98 transition-all"
                  >
                    Close Preview
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
