import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Eye, MessageCircle } from 'lucide-react';
import { downloadManager } from '@/utils/downloadManager';

const Hero = () => {
  const [currentRole, setCurrentRole] = useState(0);
  const roles = [
    "Full-Stack Software Developer",
    "React & Flask Specialist", 
    "eCommerce Platform Builder",
    "Tech Solutions Architect"
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentRole((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCVDownload = async () => {
    await downloadManager.initiateDownload(
      'https://drive.google.com/uc?export=download&id=1CZIur6ujvKKybbO8ST7DlYgql8PkPAj6'
    );
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center relative overflow-hidden px-4 pt-20 md:pt-24 lg:pt-0">
      {/* Enhanced Animated Background */}
      <div className="absolute inset-0 bg-cyber-gradient">
        {/* Floating Tech Logos */}
        <div className="absolute inset-0 opacity-10">
          {['⚛️', '🐍', '🔥', '📊', '⚡', '🤖'].map((icon, i) => (
            <motion.div
              key={i}
              className="absolute text-2xl md:text-4xl"
              style={{
                left: `${20 + (i * 15)}%`,
                top: `${20 + (i * 10)}%`,
              }}
              animate={{
                y: [0, -30, 0],
                rotate: [0, 180, 360],
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 8 + i * 2,
                repeat: Infinity,
                delay: i * 1.5,
              }}
            >
              {icon}
            </motion.div>
          ))}
        </div>

        {/* Animated Grid Pattern */}
        <div className="absolute inset-0 opacity-5">
          <div className="grid grid-cols-8 lg:grid-cols-12 grid-rows-6 lg:grid-rows-8 h-full w-full">
            {[...Array(48)].map((_, i) => (
              <motion.div
                key={i}
                className="border border-cyber-aqua"
                animate={{
                  opacity: [0, 0.3, 0],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}
          </div>
        </div>

        {/* Code Rain Effect */}
        <div className="absolute inset-0 opacity-10">
          {[...Array(20)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-xs font-jetbrains text-cyber-aqua"
              style={{
                left: `${Math.random() * 100}%`,
                top: `-20px`,
              }}
              animate={{
                y: '100vh',
                opacity: [0, 1, 0],
              }}
              transition={{
                duration: 5 + Math.random() * 3,
                repeat: Infinity,
                delay: Math.random() * 3,
              }}
            >
              {Math.random().toString(36).substring(7)}
            </motion.div>
          ))}
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 lg:px-6">
        <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
          
          {/* Text Content */}
          <motion.div
            className="order-2 lg:order-1 text-center lg:text-left"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
          >
            {/* Main Heading */}
            <motion.h1
              className="text-2xl md:text-3xl lg:text-6xl font-orbitron font-bold mb-3 lg:mb-6"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.3 }}
            >
              <span className="text-text-light">Hi, I'm </span>
              <span className="text-cyber-aqua neon-text">Ismail Sufiani Komesha</span>
            </motion.h1>

            <motion.h2
              className="text-lg md:text-xl lg:text-4xl font-orbitron font-bold mb-4 lg:mb-8 text-text-light"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.5 }}
            >
              I Engineer Digital Systems That{' '}
              <span className="text-neon-pink neon-text">Think</span>,{' '}
              <span className="text-electric-yellow neon-text">Scale</span> &{' '}
              <span className="text-cyber-aqua neon-text">Deliver</span>.
            </motion.h2>

            {/* Animated Role Text */}
            <motion.div
              className="mb-3 lg:mb-6 h-8 lg:h-12 flex items-center justify-center lg:justify-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.7 }}
            >
              <span className="text-sm lg:text-xl text-text-light mr-2">Currently:</span>
              <motion.span
                key={currentRole}
                className="text-sm lg:text-xl font-semibold text-cyber-aqua neon-text"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                {roles[currentRole]}
              </motion.span>
            </motion.div>

            {/* Intro Paragraph - Hidden on mobile */}
            <motion.p
              className="hidden lg:block text-sm lg:text-lg text-text-light mb-4 lg:mb-8 max-w-xl leading-relaxed mx-auto lg:mx-0"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.9 }}
            >
              Building retail and tech solutions with React, Flask, and modern web technologies. 
              Specialized in full-stack eCommerce platforms and user-centric applications.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              className="flex flex-col sm:flex-row gap-2 lg:gap-4 items-center lg:items-start"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.1 }}
            >
              <motion.button
                onClick={() => scrollToSection('projects')}
                className="cyber-button text-space-blue font-semibold px-4 lg:px-8 py-2 lg:py-4 rounded-lg text-sm lg:text-lg transition-all duration-300 hover:scale-105 flex items-center gap-2 w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 240, 0.5)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Eye className="w-3 h-3 lg:w-5 lg:h-5" />
                View My Work
              </motion.button>

              <motion.button
                onClick={handleCVDownload}
                className="glass-panel border-cyber-aqua text-cyber-aqua font-semibold px-4 lg:px-8 py-2 lg:py-4 rounded-lg text-sm lg:text-lg transition-all duration-300 hover:bg-cyber-aqua hover:text-space-blue flex items-center gap-2 w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(0, 255, 240, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                <Download className="w-3 h-3 lg:w-5 lg:h-5" />
                Download CV
              </motion.button>

              <motion.button
                onClick={() => scrollToSection('contact')}
                className="glass-panel border-neon-pink text-neon-pink font-semibold px-4 lg:px-8 py-2 lg:py-4 rounded-lg text-sm lg:text-lg transition-all duration-300 hover:bg-neon-pink hover:text-space-blue flex items-center gap-2 w-full sm:w-auto justify-center"
                whileHover={{ scale: 1.05, boxShadow: '0 0 20px rgba(255, 0, 255, 0.3)' }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle className="w-3 h-3 lg:w-5 lg:h-5" />
                Let's Collaborate
              </motion.button>
            </motion.div>
          </motion.div>

          {/* Professional Image */}
          <motion.div
            className="order-1 lg:order-2 flex justify-center lg:justify-end"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <motion.div
              className="relative"
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 6, repeat: Infinity }}
              whileHover={{ scale: 1.05 }}
            >
              <div className="glass-panel p-2 rounded-2xl">
                <img
                  src="/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png"
                  alt="Ismail Sufiani Komesha"
                  className="w-48 h-64 md:w-64 md:h-80 lg:w-80 lg:h-96 object-cover rounded-xl shadow-2xl"
                />
                {/* Glow Effect */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyber-aqua via-neon-pink to-electric-yellow rounded-2xl opacity-20 blur-lg"></div>
              </div>
              
              {/* Floating Quote */}
              <motion.div
                className="absolute -top-4 -right-4 lg:-top-8 lg:-right-8 glass-panel p-2 lg:p-3 rounded-lg border border-electric-yellow"
                animate={{ rotate: [0, 5, -5, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
              >
                <p className="text-xs lg:text-sm text-electric-yellow font-jetbrains">
                  "Tech is art with logic."
                </p>
              </motion.div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        className="absolute bottom-4 lg:bottom-8 left-1/2 transform -translate-x-1/2 cursor-pointer"
        onClick={() => scrollToSection('about')}
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <div className="flex flex-col items-center gap-2">
          <span className="text-cyber-aqua text-xs lg:text-sm font-jetbrains">Scroll Down</span>
          <ArrowDown className="w-4 h-4 lg:w-6 lg:h-6 text-cyber-aqua animate-bounce" />
        </div>
      </motion.div>
    </section>
  );
};

export default Hero;
