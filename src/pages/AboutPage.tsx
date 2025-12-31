import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Award, Users, Clock, Shield } from 'lucide-react';
import Layout from '@/components/Layout';
import professionalPerson from '@/assets/professional-person.jpg';

const AboutPage = () => {
  const stats = [
    { icon: Users, value: '50+', label: 'Projects Completed' },
    { icon: Clock, value: '3+', label: 'Years Experience' },
    { icon: Shield, value: '99.9%', label: 'Client Satisfaction' },
    { icon: Award, value: '24/7', label: 'Support Available' },
  ];

  return (
    <Layout>
      <div className="h-full overflow-y-auto px-4 py-8">
        <div className="container mx-auto max-w-4xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-cyber-aqua mb-2">
              About Komesha Tech
            </h1>
            <p className="text-text-light/70">Your trusted technology partner</p>
          </motion.div>

          {/* Profile Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-6 rounded-xl mb-8"
          >
            <div className="flex flex-col md:flex-row items-center gap-6">
              <img
                src={professionalPerson}
                alt="Ismail Komesha"
                className="w-32 h-32 md:w-40 md:h-40 rounded-xl object-cover"
              />
              <div className="text-center md:text-left">
                <h2 className="text-xl font-orbitron font-bold text-electric-yellow mb-1">
                  Ismail Sufiani Komesha
                </h2>
                <p className="text-cyber-aqua text-sm mb-3">Founder & Lead Developer</p>
                <p className="text-text-light/80 text-sm leading-relaxed">
                  From a VETA PC maintenance and repair technician to a full-stack software developer — 
                  my journey has given me the hands-on expertise to address your technology challenges 
                  from hardware to software. I combine technical precision with a business-focused approach 
                  to deliver solutions that actually work for you.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {stats.map((stat, index) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.05 }}
                className="glass-panel p-4 rounded-lg text-center"
              >
                <stat.icon className="w-6 h-6 text-cyber-aqua mx-auto mb-2" />
                <div className="text-2xl font-bold text-electric-yellow">{stat.value}</div>
                <div className="text-xs text-text-light/60">{stat.label}</div>
              </motion.div>
            ))}
          </div>

          {/* Company Info */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-panel p-6 rounded-xl mb-8"
          >
            <h3 className="text-lg font-orbitron text-neon-pink mb-4">Why Choose Us</h3>
            <div className="grid md:grid-cols-2 gap-4 text-sm text-text-light/80">
              <div>
                <h4 className="font-semibold text-electric-yellow mb-2">Technical Expertise</h4>
                <p>Full-stack development with React, Python, and modern cloud technologies.</p>
              </div>
              <div>
                <h4 className="font-semibold text-electric-yellow mb-2">Local Understanding</h4>
                <p>Based in Tanzania, we understand the local market and business needs.</p>
              </div>
              <div>
                <h4 className="font-semibold text-electric-yellow mb-2">Reliable Support</h4>
                <p>24/7 support via WhatsApp, email, and phone for all our clients.</p>
              </div>
              <div>
                <h4 className="font-semibold text-electric-yellow mb-2">Fair Pricing</h4>
                <p>Competitive rates with transparent pricing and no hidden fees.</p>
              </div>
            </div>
          </motion.div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <Link
              to="/contact"
              className="inline-flex items-center cyber-button text-space-blue font-semibold px-6 py-3 rounded-lg hover:scale-105 transition-transform"
            >
              Start Your Project <ArrowRight className="w-4 h-4 ml-2" />
            </Link>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default AboutPage;
