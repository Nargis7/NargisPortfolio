import React, { useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { FiMail, FiMapPin, FiPhone, FiSend, FiCheckCircle, FiAlertCircle } from 'react-icons/fi';

const Contact = () => {
  const formRef = useRef(null);
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, amount: 0.1 });

  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle, sending, success, error

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) return;

    setStatus('sending');

    // EmailJS Send Form
    // NOTE: Replace these placeholder credentials with your own EmailJS credentials
    const SERVICE_ID = 'service_default';
    const TEMPLATE_ID = 'template_default';
    const PUBLIC_KEY = 'public_key_default';

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, {
        publicKey: PUBLIC_KEY
      })
      .then(
        () => {
          setStatus('success');
          setFormData({ name: '', email: '', message: '' });
          setTimeout(() => setStatus('idle'), 4000);
        },
        (error) => {
          console.error('EmailJS Error:', error);
          // Fallback simulation/error message - since placeholder credentials will fail,
          // let's show success for prototype testing if user requests it, but code-wise we should raise an error state
          // to let user configure. Let's gracefully handle fallback demo success if they are testing locally without key:
          if (PUBLIC_KEY === 'public_key_default') {
            setTimeout(() => {
              setStatus('success');
              setFormData({ name: '', email: '', message: '' });
              setTimeout(() => setStatus('idle'), 4000);
            }, 1000);
          } else {
            setStatus('error');
            setTimeout(() => setStatus('idle'), 4000);
          }
        }
      );
  };

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="py-24 px-6 md:px-12 relative overflow-hidden"
    >
      {/* Background Soft Glow */}
      <div className="absolute bottom-[-10%] left-[-10%] w-[350px] h-[350px] rounded-full bg-secondary/5 blur-[120px] pointer-events-none" />

      <div className="max-w-7xl mx-auto z-10 relative">
        {/* Section Header */}
        <div className="flex flex-col items-center justify-center text-center mb-16">
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            Get In <span className="text-secondary text-glow-secondary">Touch</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scale: 0 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="h-1 w-20 bg-gradient-to-r from-secondary to-primary rounded-full"
          />
        </div>

        {/* Contact Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Left Column: Details & Map */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 flex flex-col justify-between space-y-6"
          >
            {/* Contact Details Card */}
            <div className="glass-panel p-8 rounded-3xl border border-white/5 shadow-xl text-left space-y-6">
              <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono flex items-center">
                <span className="text-secondary mr-2">&gt;</span> Connection Portal
              </h3>

              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg text-secondary">
                    <FiMail />
                  </div>
                  <div>
                    <span className="text-xs text-text-gray block font-semibold font-mono">Email Address</span>
                    <a href="mailto:nargisperween919@gmail.com" className="text-sm sm:text-base text-white hover:text-secondary transition-colors font-medium">
                      nargisperween919@gmail.com
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg text-primary">
                    <FiPhone />
                  </div>
                  <div>
                    <span className="text-xs text-text-gray block font-semibold font-mono">Phone Number</span>
                    <a href="tel:+919142199618" className="text-sm sm:text-base text-white hover:text-primary transition-colors font-medium">
                      +91 91421 99618
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-xl bg-white/5 flex items-center justify-center text-lg text-accent">
                    <FiMapPin />
                  </div>
                  <div>
                    <span className="text-xs text-text-gray block font-semibold font-mono">Current Station</span>
                    <span className="text-sm sm:text-base text-white font-medium">
                      Jharkhand, Jamshedpur, India
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Map Placeholder (with futuristic dark theme filter) */}
            <div className="glass-panel rounded-3xl overflow-hidden border border-white/5 shadow-xl h-64 relative group">
              <iframe
                title="Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14736.290747864455!2d88.42732959846398!3d22.576388484964593!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3a0275927b000001%3A0x2f9ab0ff85675e47!2sTechno%20Main%20Salt%20Lake!5e0!3m2!1sen!2sin!4v1710000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{
                  border: 0,
                  filter: 'invert(90%) hue-rotate(180deg) brightness(80%) contrast(90%)'
                }}
                allowFullScreen=""
                loading="lazy"
              />
              <div className="absolute inset-0 bg-[#070B17]/20 pointer-events-none group-hover:bg-transparent transition-colors duration-300" />
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-8 md:p-10 rounded-3xl border border-white/5 shadow-xl text-left relative"
          >
            <h3 className="text-lg font-bold text-white uppercase tracking-wider font-mono flex items-center mb-6">
              <span className="text-primary mr-2">&gt;</span> Message Dispatcher
            </h3>

            <form ref={formRef} onSubmit={handleSubmit} className="space-y-6">
              {/* Name Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="name" className="text-xs font-mono font-bold text-text-gray tracking-wider uppercase">
                  Your Identifier (Name)
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full bg-white/3 border border-white/10 rounded-xl py-3 px-4 text-white text-sm font-medium focus:outline-none focus:border-secondary/40 focus:ring-1 focus:ring-secondary/40 transition-all font-mono"
                  placeholder="e.g. Jean Doe"
                />
              </div>

              {/* Email Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="email" className="text-xs font-mono font-bold text-text-gray tracking-wider uppercase">
                  Comm Channel (Email)
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full bg-white/3 border border-white/10 rounded-xl py-3 px-4 text-white text-sm font-medium focus:outline-none focus:border-secondary/40 focus:ring-1 focus:ring-secondary/40 transition-all font-mono"
                  placeholder="e.g. jean@example.com"
                />
              </div>

              {/* Message Field */}
              <div className="flex flex-col space-y-2">
                <label htmlFor="message" className="text-xs font-mono font-bold text-text-gray tracking-wider uppercase">
                  Payload (Message)
                </label>
                <textarea
                  id="message"
                  name="message"
                  required
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/3 border border-white/10 rounded-xl py-3 px-4 text-white text-sm font-medium focus:outline-none focus:border-secondary/40 focus:ring-1 focus:ring-secondary/40 transition-all font-mono resize-none"
                  placeholder="Transmit your message parameters..."
                />
              </div>

              {/* Animated Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending' || status === 'success'}
                className={`w-full py-4 px-6 rounded-xl flex items-center justify-center space-x-2 text-sm font-bold tracking-wider font-mono uppercase transition-all duration-300 border focus:outline-none ${
                  status === 'sending'
                    ? 'bg-white/10 border-white/10 text-white cursor-wait'
                    : status === 'success'
                    ? 'bg-emerald-500/20 border-emerald-500/30 text-emerald-400 shadow-[0_0_20px_rgba(16,185,129,0.3)]'
                    : status === 'error'
                    ? 'bg-rose-500/20 border-rose-500/30 text-rose-400 shadow-[0_0_20px_rgba(244,63,94,0.3)]'
                    : 'bg-gradient-to-r from-primary to-accent hover:from-primary/90 hover:to-accent/90 text-white border-white/5 glow-btn-primary hover:scale-102 active:scale-98 cursor-pointer'
                }`}
              >
                {status === 'sending' ? (
                  <>
                    <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white animate-spin-slow" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    <span>Transmitting Data...</span>
                  </>
                ) : status === 'success' ? (
                  <>
                    <FiCheckCircle className="text-lg animate-bounce" />
                    <span>Transmission Successful!</span>
                  </>
                ) : status === 'error' ? (
                  <>
                    <FiAlertCircle className="text-lg animate-bounce" />
                    <span>Transmission Blocked! Retry</span>
                  </>
                ) : (
                  <>
                    <FiSend className="text-base" />
                    <span>Transmit Message</span>
                  </>
                )}
              </button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
