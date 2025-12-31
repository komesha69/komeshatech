import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, RefreshCw, Lock, Zap, Headphones } from 'lucide-react';

const Guarantees = () => {
  const guarantees = [
    {
      icon: RefreshCw,
      title: '30-Day Money-Back Guarantee',
      description: 'Not satisfied? Get a full refund within 30 days of hosting service purchase, no questions asked.',
      color: 'cyber-aqua'
    },
    {
      icon: Clock,
      title: '99.9% Uptime Guarantee',
      description: 'Your website stays online. We guarantee 99.9% uptime backed by enterprise-grade infrastructure and monitoring.',
      color: 'neon-pink'
    },
    {
      icon: Shield,
      title: 'Data Protection & Privacy',
      description: 'Your data is encrypted and secure. We comply with international privacy standards and never share your information.',
      color: 'electric-yellow'
    },
    {
      icon: Lock,
      title: 'Free SSL Certificate',
      description: 'Every website gets a free SSL certificate for secure HTTPS connections, protecting your visitors and improving SEO.',
      color: 'cyber-aqua'
    },
    {
      icon: Zap,
      title: 'Performance Promise',
      description: 'Lightning-fast loading speeds with NVMe SSD storage and LiteSpeed web server technology for optimal performance.',
      color: 'neon-pink'
    },
    {
      icon: Headphones,
      title: '24/7 Technical Support',
      description: 'Round-the-clock support via WhatsApp, email, and phone. Get help whenever you need it, in English or Swahili.',
      color: 'electric-yellow'
    }
  ];

  return (
    <section className="py-12 md:py-16 px-4 md:px-6 bg-gradient-to-br from-slate-900 to-space-blue">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-10"
        >
          <h2 className="text-3xl md:text-5xl font-orbitron font-bold text-neon-pink neon-text mb-3">
            Our Guarantees
          </h2>
          <p className="text-base md:text-lg text-text-light max-w-2xl mx-auto">
            Your success is our priority. Here's what we promise.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
          {guarantees.map((guarantee, index) => (
            <motion.div
              key={guarantee.title}
              className="glass-panel p-5 md:p-6 rounded-lg hover:scale-105 transition-transform duration-300"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <div className={`inline-flex p-3 rounded-lg bg-${guarantee.color}/10 mb-4`}>
                <guarantee.icon className={`w-6 h-6 md:w-7 md:h-7 text-${guarantee.color}`} />
              </div>
              
              <h3 className="text-base md:text-lg font-orbitron font-bold text-electric-yellow mb-2">
                {guarantee.title}
              </h3>
              
              <p className="text-text-light text-sm md:text-base leading-relaxed">
                {guarantee.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Compact Trust Elements */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-8 glass-panel p-5 md:p-6 rounded-lg text-center"
        >
          <h3 className="text-lg md:text-xl font-orbitron font-bold text-cyber-aqua mb-3">
            Licensed & Registered Business
          </h3>
          <p className="text-text-light text-sm md:text-base max-w-2xl mx-auto mb-4">
            Komesha Tech is a registered business in Tanzania, committed to professional standards and quality service.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3 md:gap-5">
            <div className="flex items-center space-x-2">
              <Shield className="w-4 h-4 md:w-5 md:h-5 text-cyber-aqua" />
              <span className="text-text-light text-xs md:text-sm">Licensed</span>
            </div>
            <div className="flex items-center space-x-2">
              <Lock className="w-4 h-4 md:w-5 md:h-5 text-neon-pink" />
              <span className="text-text-light text-xs md:text-sm">Secure</span>
            </div>
            <div className="flex items-center space-x-2">
              <Zap className="w-4 h-4 md:w-5 md:h-5 text-electric-yellow" />
              <span className="text-text-light text-xs md:text-sm">Fast</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Guarantees;