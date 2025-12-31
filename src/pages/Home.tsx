import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Code, Server, ArrowRight, Shield, Zap, Clock } from 'lucide-react';
import Layout from '@/components/Layout';

const Home = () => {
  const services = [
    {
      icon: Globe,
      title: 'Web Development',
      description: 'Custom responsive websites that convert visitors to customers',
      path: '/web-development',
      color: 'cyber-aqua'
    },
    {
      icon: Code,
      title: 'Software Development',
      description: 'Full-stack applications built with modern technologies',
      path: '/software-development',
      color: 'neon-pink'
    },
    {
      icon: Server,
      title: 'Web Hosting',
      description: 'Fast, secure hosting with 99.9% uptime guarantee',
      path: '/hosting',
      color: 'electric-yellow'
    }
  ];

  const trustIndicators = [
    { icon: Shield, label: 'SSL Secured' },
    { icon: Zap, label: '99.9% Uptime' },
    { icon: Clock, label: '24/7 Support' },
  ];

  return (
    <Layout>
      <div className="h-full flex flex-col justify-center px-3 md:px-4 py-4 md:py-8">
        <div className="container mx-auto max-w-6xl">
          {/* Hero Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4 md:mb-8 lg:mb-12"
          >
            <h1 className="text-xl sm:text-2xl md:text-5xl lg:text-6xl font-orbitron font-bold mb-2 md:mb-4">
              <span className="text-text-light">Let's bring your </span>
              <span className="text-cyber-aqua neon-text">dreams</span>
              <span className="text-text-light"> to life</span>
            </h1>
            <p className="text-xs sm:text-sm md:text-xl text-text-light/80 max-w-2xl mx-auto">
              Web Development • Software Solutions • Reliable Hosting
            </p>
          </motion.div>

          {/* Service Cards - Horizontal on mobile */}
          <div className="grid grid-cols-3 gap-2 md:gap-4 lg:gap-6 mb-4 md:mb-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Link
                  to={service.path}
                  className="block glass-panel p-2 md:p-6 rounded-lg md:rounded-xl hover:scale-[1.02] transition-all duration-300 group h-full"
                >
                  <div className={`w-8 h-8 md:w-12 md:h-12 rounded-md md:rounded-lg bg-${service.color}/20 flex items-center justify-center mb-2 md:mb-4 mx-auto md:mx-0`}>
                    <service.icon className={`w-4 h-4 md:w-6 md:h-6 text-${service.color}`} />
                  </div>
                  <h3 className={`text-xs md:text-xl font-orbitron font-bold text-${service.color} mb-1 md:mb-2 text-center md:text-left`}>
                    {service.title.split(' ')[0]}
                    <span className="hidden md:inline"> {service.title.split(' ')[1]}</span>
                  </h3>
                  <p className="text-text-light/70 text-[10px] md:text-sm mb-2 md:mb-4 hidden md:block">
                    {service.description}
                  </p>
                  <div className={`hidden md:flex items-center text-${service.color} text-sm font-medium group-hover:translate-x-2 transition-transform`}>
                    Learn More <ArrowRight className="w-4 h-4 ml-1" />
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 md:gap-6 lg:gap-12 mb-3 md:mb-0"
          >
            {trustIndicators.map((item, index) => (
              <div key={index} className="flex items-center space-x-1 md:space-x-2 text-text-light/60">
                <item.icon className="w-3 h-3 md:w-4 md:h-4 text-cyber-aqua" />
                <span className="text-[10px] md:text-sm">{item.label}</span>
              </div>
            ))}
          </motion.div>

          {/* Quick Contact */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-center mt-3 md:mt-8"
          >
            <Link
              to="/contact"
              className="inline-flex items-center cyber-button text-space-blue font-semibold px-4 py-2 md:px-6 md:py-3 rounded-lg hover:scale-105 transition-transform text-xs md:text-base"
            >
              Get Started Today
              <ArrowRight className="w-3 h-3 md:w-4 md:h-4 ml-1 md:ml-2" />
            </Link>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Home;
