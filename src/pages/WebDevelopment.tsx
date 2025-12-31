import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, CheckCircle, ArrowRight, Smartphone, Palette, Search, Zap } from 'lucide-react';
import Layout from '@/components/Layout';

const WebDevelopment = () => {
  const features = [
    { icon: Smartphone, title: 'Responsive Design', description: 'Works perfectly on all devices' },
    { icon: Palette, title: 'Custom Design', description: 'Unique designs tailored to your brand' },
    { icon: Search, title: 'SEO Optimized', description: 'Built to rank on search engines' },
    { icon: Zap, title: 'Fast Loading', description: 'Optimized for speed and performance' },
  ];

  const packages = [
    {
      name: 'Starter Website',
      price: '150,000',
      features: ['5-page responsive website', 'Mobile optimized', 'Contact form', 'Basic SEO', '1 month support'],
      popular: false
    },
    {
      name: 'Business Website',
      price: '350,000',
      features: ['10+ page website', 'Custom design', 'CMS integration', 'Advanced SEO', 'Social media integration', '3 months support'],
      popular: true
    },
    {
      name: 'E-Commerce',
      price: '500,000',
      features: ['Full online store', 'Payment integration', 'Product management', 'Order tracking', 'Admin dashboard', '6 months support'],
      popular: false
    }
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
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-cyber-aqua/20 mb-4">
              <Globe className="w-8 h-8 text-cyber-aqua" />
            </div>
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-cyber-aqua mb-2">
              Web Development
            </h1>
            <p className="text-text-light/70 max-w-xl mx-auto">
              Professional websites that help your business grow online
            </p>
          </motion.div>

          {/* Features Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel p-4 rounded-lg text-center"
              >
                <feature.icon className="w-6 h-6 text-cyber-aqua mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-electric-yellow mb-1">{feature.title}</h3>
                <p className="text-xs text-text-light/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Pricing Packages */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {packages.map((pkg, index) => (
              <motion.div
                key={pkg.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass-panel p-6 rounded-xl relative ${pkg.popular ? 'ring-2 ring-cyber-aqua' : ''}`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-cyber-aqua text-space-blue text-xs px-3 py-1 rounded-full font-semibold">
                      Popular
                    </span>
                  </div>
                )}
                <h3 className="text-lg font-orbitron font-bold text-electric-yellow mb-2">{pkg.name}</h3>
                <div className="text-2xl font-bold text-cyber-aqua mb-4">
                  {pkg.price}<span className="text-sm text-text-light/60">/=</span>
                </div>
                <ul className="space-y-2 mb-6">
                  {pkg.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-sm text-text-light/80">
                      <CheckCircle className="w-4 h-4 text-cyber-aqua mr-2 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => window.open(`https://wa.me/255656899969?text=Hello, I'm interested in the ${pkg.name} package for ${pkg.price}/=`, '_blank')}
                  className={`w-full py-2 rounded-lg font-semibold text-sm transition-all ${
                    pkg.popular
                      ? 'cyber-button text-space-blue'
                      : 'border border-cyber-aqua/50 text-cyber-aqua hover:bg-cyber-aqua/10'
                  }`}
                >
                  Get Started
                </button>
              </motion.div>
            ))}
          </div>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center"
          >
            <p className="text-text-light/60 mb-4">Need something custom? Let's discuss your project.</p>
            <Link
              to="/contact"
              className="inline-flex items-center text-cyber-aqua hover:text-cyber-aqua/80 font-medium"
            >
              Contact Us <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default WebDevelopment;
