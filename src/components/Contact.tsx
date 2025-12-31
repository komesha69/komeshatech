
import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Youtube } from 'lucide-react';
import ContactForm from './ContactForm';

const Contact = () => {
  const contactInfo = [
    {
      label: 'Email',
      value: 'ismailsufiani@gmail.com',
      href: 'mailto:ismailsufiani@gmail.com',
      color: 'cyber-aqua'
    },
    {
      label: 'WhatsApp',
      value: '+255 759095869',
      href: 'https://wa.me/255759095869',
      color: 'neon-pink'
    },
    {
      label: 'Location',
      value: 'Mbeya, Tanzania',
      href: '#',
      color: 'electric-yellow'
    }
  ];

  const socialLinks = [
    { 
      icon: Github, 
      label: 'GitHub', 
      href: 'https://github.com/komesha69', 
      color: 'cyber-aqua' 
    },
    { 
      icon: Linkedin, 
      label: 'LinkedIn', 
      href: 'https://linkedin.com/in/ismail-komesha', 
      color: 'neon-pink' 
    },
    { 
      icon: Youtube, 
      label: 'YouTube', 
      href: 'https://www.youtube.com/channel/UCnM8aJqgt5f4b6JSvbtdgNQ', 
      color: 'electric-yellow' 
    },
  ];

  return (
    <section id="contact" className="py-20 px-6 bg-gradient-to-br from-space-blue to-slate-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-neon-pink neon-text mb-4">
            Let's Connect
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Ready to build something amazing together? Let's discuss your next project
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="glass-panel p-8 rounded-lg"
          >
            <h3 className="text-2xl font-orbitron text-cyber-aqua mb-6">
              Send Message
            </h3>
            <ContactForm />
          </motion.div>

          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            {/* Contact Information */}
            <div className="glass-panel p-6 rounded-lg">
              <h3 className="text-2xl font-orbitron text-electric-yellow mb-6">
                Contact Information
              </h3>
              <div className="space-y-4">
                {contactInfo.map((info, index) => (
                  <motion.div
                    key={info.label}
                    className="flex items-center justify-between p-4 bg-space-blue/30 rounded-lg"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02 }}
                  >
                    <div>
                      <div className="text-text-light/60 text-sm">{info.label}</div>
                      <a
                        href={info.href}
                        target={info.href.startsWith('http') ? '_blank' : undefined}
                        rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                        className={`text-${info.color} font-medium hover:text-${info.color}/80 transition-colors`}
                      >
                        {info.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Social Links */}
            <div className="glass-panel p-6 rounded-lg">
              <h3 className="text-2xl font-orbitron text-neon-pink mb-6">
                Follow Me
              </h3>
              <div className="space-y-3">
                {socialLinks.map((social, index) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`flex items-center space-x-4 p-4 bg-space-blue/30 rounded-lg text-${social.color} hover:bg-${social.color}/10 transition-all duration-300`}
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ scale: 1.02, x: 10 }}
                  >
                    <social.icon className="w-6 h-6" />
                    <span className="font-medium">{social.label}</span>
                  </motion.a>
                ))}
              </div>
            </div>

            {/* Availability */}
            <motion.div
              className="glass-panel p-6 rounded-lg text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
            >
              <div className="flex items-center justify-center space-x-2 mb-3">
                <div className="w-3 h-3 bg-cyber-aqua rounded-full animate-pulse" />
                <span className="text-cyber-aqua font-orbitron font-semibold">
                  Available for Projects
                </span>
              </div>
              <p className="text-text-light text-sm">
                Open to new opportunities and collaborations
              </p>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
