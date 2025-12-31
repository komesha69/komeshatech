import React from 'react';
import { motion } from 'framer-motion';
import { Globe, Server, Shield, Code, Phone, Mail, CheckCircle } from 'lucide-react';
import komeshaLogo from '@/assets/komesha-logo.png';
import professionalPerson from '@/assets/professional-person.jpg';

const Komtech = () => {
  const hostingPlans = [
    {
      name: 'Alpha Plan',
      price: '100,000',
      currency: '/=',
      features: [
        'Unlimited Email Addresses',
        '1GB NVMe SSD Storage',
        'Unlimited Bandwidth',
        'LiteSpeed Web Supported',
        'NodeJS, Python Supported',
        'Free 24/7 Support',
        'Free Accounts Migration',
        'One-click Softaculous Scripts'
      ]
    },
    {
      name: 'Beta Plan',
      price: '120,000',
      currency: '/=',
      popular: true,
      features: [
        'Unlimited Email Addresses',
        '5GB NVMe SSD Storage',
        'Unlimited Bandwidth',
        'LiteSpeed Web Server',
        'NodeJS, Python Supported',
        'Free Daily Backup',
        'Free Accounts Migration',
        'One-click Softaculous Scripts'
      ]
    },
    {
      name: 'Gamma',
      price: '140,000',
      currency: '/=',
      features: [
        'Unlimited Email Addresses',
        '10GB NVMe SSD Storage',
        'Unlimited Bandwidth',
        'LiteSpeed Web Supported',
        'NodeJS, Python Supported',
        'Free Daily Backup',
        'Free Accounts Migration',
        'One-click Softaculous Scripts'
      ]
    },
    {
      name: 'Delta Plan',
      price: '170,000',
      currency: '/=',
      features: [
        'Unlimited Email Addresses',
        'Unlimited NVMe SSD Storage',
        'Unlimited Bandwidth',
        'LiteSpeed Web Supported',
        'NodeJS, Python Supported',
        'Free 24/7 Support',
        'Free Accounts Migration',
        'One-click Softaculous Scripts'
      ]
    }
  ];

  const services = [
    {
      icon: Globe,
      title: 'Professional Web Design',
      description: 'Custom responsive websites tailored to your business needs'
    },
    {
      icon: Server,
      title: 'Reliable Web Hosting',
      description: 'Fast, secure, and reliable hosting solutions with 99.9% uptime'
    },
    {
      icon: Shield,
      title: 'Domain Registration',
      description: 'Secure your online identity with professional domain registration'
    },
    {
      icon: Code,
      title: 'Web Development Training',
      description: 'Expert training programs to build your web development skills'
    }
  ];

  return (
    <section id="komtech" className="py-20 px-6 bg-gradient-to-br from-slate-900 to-space-blue">
      <div className="container mx-auto max-w-7xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <img 
              src={komeshaLogo} 
              alt="Komesha Tech Logo" 
              className="h-16 w-16 mr-4"
            />
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-cyber-aqua neon-text">
              KOMESHA TECH
            </h2>
          </div>
          <p className="text-xl md:text-2xl text-electric-yellow font-semibold mb-4">
            Let's bring your dreams to life.
          </p>
          <p className="text-base md:text-lg text-text-light max-w-2xl mx-auto">
            From stunning websites to reliable hosting - we handle everything so you can focus on growing your business
          </p>
        </motion.div>

        {/* Compact Services Strip */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-12 overflow-x-auto"
        >
          <div className="flex gap-3 md:gap-4 pb-2 min-w-max md:justify-center px-2">
            {services.map((service, index) => (
              <motion.div
                key={service.title}
                className="glass-panel px-4 py-3 rounded-lg flex items-center space-x-3 hover:scale-105 transition-transform duration-300 min-w-[200px] md:min-w-0"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
              >
                <service.icon className="w-6 h-6 text-cyber-aqua flex-shrink-0" />
                <div className="text-left">
                  <h3 className="text-sm font-semibold text-electric-yellow whitespace-nowrap">
                    {service.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Hosting Plans Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="text-center mb-10">
            <h3 className="text-2xl md:text-4xl font-orbitron font-bold text-neon-pink mb-3">
              Need a Website? Choose Your Hosting Plan
            </h3>
            <p className="text-base md:text-lg text-text-light">
              Let's bring your dreams to life.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {hostingPlans.map((plan, index) => (
              <motion.div
                key={plan.name}
                className={`glass-panel p-6 rounded-lg relative ${
                  plan.popular ? 'ring-2 ring-cyber-aqua scale-105' : ''
                }`}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: plan.popular ? 1.05 : 1.02 }}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                    <span className="bg-cyber-aqua text-space-blue px-3 py-1 rounded-full text-sm font-semibold">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <div className="text-center mb-6">
                  <h4 className="text-xl font-orbitron font-bold text-electric-yellow mb-2">
                    {plan.name}
                  </h4>
                  <div className="text-3xl font-bold text-cyber-aqua mb-1">
                    {plan.price}
                    <span className="text-lg text-text-light">{plan.currency}</span>
                  </div>
                </div>

                <div className="space-y-3 mb-6">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-center space-x-2">
                      <CheckCircle className="w-4 h-4 text-cyber-aqua flex-shrink-0" />
                      <span className="text-text-light text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                <button 
                  onClick={() => window.open(`https://wa.me/255656899969?text=Hello, I want to order the ${plan.name} hosting package for ${plan.price}${plan.currency}. Please provide more details.`, '_blank')}
                  className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 ${
                    plan.popular 
                      ? 'cyber-button text-space-blue hover:scale-105' 
                      : 'glass-panel text-cyber-aqua border border-cyber-aqua/50 hover:bg-cyber-aqua/10'
                  }`}
                >
                  Order Now
                </button>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Compact Contact Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 md:p-8 rounded-lg max-w-2xl mx-auto mb-12"
        >
          <div className="flex flex-col md:flex-row items-center gap-6">
            <div className="relative flex-shrink-0">
              <img 
                src={professionalPerson} 
                alt="Ismail Komesha - Tech Expert" 
                className="w-32 h-32 md:w-40 md:h-40 object-cover rounded-lg shadow-lg"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-space-blue/60 to-transparent rounded-lg" />
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <h4 className="text-xl md:text-2xl font-orbitron font-bold text-electric-yellow mb-2">
                Ready to Get Started?
              </h4>
              <p className="text-text-light mb-4 text-sm md:text-base">
                Let's Build Your Future Online Together
              </p>
              
              <div className="space-y-3">
                <div className="flex items-center justify-center md:justify-start space-x-2">
                  <Phone className="w-4 h-4 text-cyber-aqua" />
                  <span className="text-lg md:text-xl font-bold text-cyber-aqua">0656 899 969</span>
                </div>
                
                <button 
                  onClick={() => window.open('https://wa.me/255656899969?text=Hello, I need more details about your web hosting and development services', '_blank')}
                  className="cyber-button text-space-blue font-semibold py-2 md:py-3 px-6 rounded-lg transition-all duration-300 hover:scale-105 text-sm md:text-base"
                >
                  Text us on WhatsApp
                </button>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Compact Additional Info */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">{/* Professional Image and Contact */}

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-panel p-5 rounded-lg"
          >
            <h4 className="text-lg font-orbitron text-neon-pink mb-3 flex items-center">
              <CheckCircle className="w-5 h-5 mr-2" />
              Additional Services
            </h4>
            <div className="space-y-2 text-sm">
              <p className="text-text-light">✓ Custom Website Development</p>
              <p className="text-text-light">✓ Domain: TZS 35,000/year</p>
              <p className="text-text-light">✓ Free SSL Certificate</p>
              <p className="text-text-light">✓ Website Migration</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="glass-panel p-5 rounded-lg text-center"
          >
            <h4 className="text-lg font-orbitron text-electric-yellow mb-2">
              Complete Business Package
            </h4>
            <div className="text-2xl font-bold text-cyber-aqua mb-2">
              FROM 150,000/=
            </div>
            <p className="text-text-light text-xs mb-3">Website + Hosting + Domain</p>
            <button 
              onClick={() => window.open('https://wa.me/255656899969?text=Hi, I want to learn more about the Complete Business Package starting at 150,000/=', '_blank')}
              className="cyber-button text-space-blue font-semibold py-2 px-4 rounded text-sm hover:scale-105 transition-all"
            >
              Get Started
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Komtech;