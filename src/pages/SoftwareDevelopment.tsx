import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Code, CheckCircle, ArrowRight, Database, Smartphone, Cloud, Settings } from 'lucide-react';
import Layout from '@/components/Layout';

const SoftwareDevelopment = () => {
  const services = [
    { icon: Database, title: 'Full-Stack Applications', description: 'Complete web applications with frontend and backend' },
    { icon: Smartphone, title: 'Mobile-First Apps', description: 'Progressive web apps that work on any device' },
    { icon: Cloud, title: 'API Development', description: 'RESTful APIs and backend services' },
    { icon: Settings, title: 'System Integration', description: 'Connect your existing systems seamlessly' },
  ];

  const technologies = [
    'React', 'TypeScript', 'Python', 'Flask', 'PostgreSQL', 'Node.js', 'Tailwind CSS', 'Docker'
  ];

  const processSteps = [
    { step: '01', title: 'Consultation', description: 'Understand your needs and requirements' },
    { step: '02', title: 'Planning', description: 'Design the solution architecture' },
    { step: '03', title: 'Development', description: 'Build with modern technologies' },
    { step: '04', title: 'Delivery', description: 'Deploy and provide ongoing support' },
  ];

  return (
    <Layout>
      <div className="h-full overflow-y-auto px-4 py-8">
        <div className="container mx-auto max-w-6xl">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-neon-pink/20 mb-4">
              <Code className="w-8 h-8 text-neon-pink" />
            </div>
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-neon-pink mb-2">
              Software Development
            </h1>
            <p className="text-text-light/70 max-w-xl mx-auto">
              Custom software solutions built with expertise and precision
            </p>
          </motion.div>

          {/* Services Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel p-4 rounded-lg text-center"
              >
                <service.icon className="w-6 h-6 text-neon-pink mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-electric-yellow mb-1">{service.title}</h3>
                <p className="text-xs text-text-light/60">{service.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Process Steps */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-panel p-6 rounded-xl mb-8"
          >
            <h2 className="text-lg font-orbitron text-electric-yellow mb-4 text-center">How We Work</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {processSteps.map((step, index) => (
                <div key={step.step} className="text-center">
                  <div className="text-2xl font-orbitron font-bold text-neon-pink mb-1">{step.step}</div>
                  <div className="text-sm font-semibold text-text-light mb-1">{step.title}</div>
                  <div className="text-xs text-text-light/60">{step.description}</div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Technologies */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mb-8"
          >
            <h2 className="text-lg font-orbitron text-cyber-aqua mb-4 text-center">Technologies We Use</h2>
            <div className="flex flex-wrap justify-center gap-2">
              {technologies.map((tech, index) => (
                <span
                  key={tech}
                  className="px-3 py-1 bg-cyber-aqua/10 text-cyber-aqua rounded-full text-sm font-medium"
                >
                  {tech}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Pricing Note */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-6 rounded-xl text-center"
          >
            <h3 className="text-lg font-orbitron text-electric-yellow mb-2">Custom Pricing</h3>
            <p className="text-text-light/70 text-sm mb-4">
              Every project is unique. Contact us for a free consultation and quote.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                onClick={() => window.open('https://wa.me/255656899969?text=Hello, I need a custom software solution. Can we discuss my project?', '_blank')}
                className="cyber-button text-space-blue font-semibold px-6 py-2 rounded-lg text-sm"
              >
                WhatsApp Us
              </button>
              <Link
                to="/contact"
                className="border border-neon-pink text-neon-pink font-semibold px-6 py-2 rounded-lg text-sm hover:bg-neon-pink/10 transition-colors inline-flex items-center justify-center"
              >
                Send Email <ArrowRight className="w-4 h-4 ml-1" />
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default SoftwareDevelopment;
