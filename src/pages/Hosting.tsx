import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Server, CheckCircle, ArrowRight, Shield, Zap, Clock, HardDrive } from 'lucide-react';
import Layout from '@/components/Layout';

const Hosting = () => {
  const features = [
    { icon: Zap, title: 'LiteSpeed Server', description: 'Ultra-fast page loading' },
    { icon: Shield, title: 'Free SSL', description: 'Secure encrypted connection' },
    { icon: Clock, title: '99.9% Uptime', description: 'Always online guarantee' },
    { icon: HardDrive, title: 'NVMe SSD', description: 'High-speed storage' },
  ];

  const plans = [
    {
      name: 'Alpha',
      price: '100,000',
      storage: '1GB NVMe SSD',
      features: ['Unlimited Email', 'Unlimited Bandwidth', 'LiteSpeed Server', 'NodeJS & Python', '24/7 Support', 'Free Migration'],
      popular: false
    },
    {
      name: 'Beta',
      price: '120,000',
      storage: '5GB NVMe SSD',
      features: ['Unlimited Email', 'Unlimited Bandwidth', 'LiteSpeed Server', 'NodeJS & Python', 'Daily Backup', 'Free Migration'],
      popular: true
    },
    {
      name: 'Gamma',
      price: '140,000',
      storage: '10GB NVMe SSD',
      features: ['Unlimited Email', 'Unlimited Bandwidth', 'LiteSpeed Server', 'NodeJS & Python', 'Daily Backup', 'Free Migration'],
      popular: false
    },
    {
      name: 'Delta',
      price: '170,000',
      storage: 'Unlimited SSD',
      features: ['Unlimited Email', 'Unlimited Bandwidth', 'LiteSpeed Server', 'NodeJS & Python', '24/7 Support', 'Free Migration'],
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
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-xl bg-electric-yellow/20 mb-4">
              <Server className="w-8 h-8 text-electric-yellow" />
            </div>
            <h1 className="text-3xl md:text-4xl font-orbitron font-bold text-electric-yellow mb-2">
              Web Hosting
            </h1>
            <p className="text-text-light/70 max-w-xl mx-auto">
              Fast, secure, and reliable hosting for your website
            </p>
          </motion.div>

          {/* Features */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {features.map((feature, index) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="glass-panel p-4 rounded-lg text-center"
              >
                <feature.icon className="w-6 h-6 text-electric-yellow mx-auto mb-2" />
                <h3 className="text-sm font-semibold text-cyber-aqua mb-1">{feature.title}</h3>
                <p className="text-xs text-text-light/60">{feature.description}</p>
              </motion.div>
            ))}
          </div>

          {/* Hosting Plans */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
            {plans.map((plan, index) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`glass-panel p-5 rounded-xl relative ${plan.popular ? 'ring-2 ring-cyber-aqua' : ''}`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-cyber-aqua text-space-blue text-xs px-3 py-1 rounded-full font-semibold">
                      Popular
                    </span>
                  </div>
                )}
                <h3 className="text-lg font-orbitron font-bold text-electric-yellow mb-1">{plan.name}</h3>
                <div className="text-xs text-cyber-aqua mb-2">{plan.storage}</div>
                <div className="text-2xl font-bold text-cyber-aqua mb-4">
                  {plan.price}<span className="text-sm text-text-light/60">/=</span>
                </div>
                <ul className="space-y-2 mb-4">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-start text-xs text-text-light/80">
                      <CheckCircle className="w-3 h-3 text-cyber-aqua mr-2 flex-shrink-0 mt-0.5" />
                      {feature}
                    </li>
                  ))}
                </ul>
                <button
                  onClick={() => window.open(`https://wa.me/255656899969?text=Hello, I want to order the ${plan.name} hosting plan for ${plan.price}/=`, '_blank')}
                  className={`w-full py-2 rounded-lg font-semibold text-sm transition-all ${
                    plan.popular
                      ? 'cyber-button text-space-blue'
                      : 'border border-cyber-aqua/50 text-cyber-aqua hover:bg-cyber-aqua/10'
                  }`}
                >
                  Order Now
                </button>
              </motion.div>
            ))}
          </div>

          {/* Domain Add-on */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="glass-panel p-6 rounded-xl text-center"
          >
            <h3 className="text-lg font-orbitron text-neon-pink mb-2">Need a Domain?</h3>
            <p className="text-text-light/70 text-sm mb-2">
              Register your domain starting at <span className="text-cyber-aqua font-bold">35,000/=</span> per year
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center text-cyber-aqua hover:text-cyber-aqua/80 font-medium text-sm"
            >
              Contact Us for Domain Registration <ArrowRight className="w-4 h-4 ml-1" />
            </Link>
          </motion.div>
        </div>
      </div>
    </Layout>
  );
};

export default Hosting;
