import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';

const Testimonials = () => {
  const testimonials = [
    {
      name: 'Heritage Group TZ',
      role: 'E-Commerce Client',
      company: 'Heritage Group Ltd',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      rating: 5,
      text: 'Outstanding work on our e-commerce platform. Professional, timely delivery, and excellent communication throughout the project. Our online sales have increased significantly since launch.',
      project: 'Full E-Commerce Platform',
      result: 'Increased online sales by 150% in first 3 months'
    },
    {
      name: 'XMation Media',
      role: 'Digital Media Client',
      company: 'XMation Media',
      image: '/lovable-uploads/16cd0761-ef74-4817-bc53-a2bdb15ac48b.png',
      rating: 5,
      text: 'Exceptional development skills! Built our news platform with Flask backend and React frontend. The platform handles high traffic smoothly and the admin panel is very user-friendly.',
      project: 'News & Media Platform',
      result: 'Processing 10K+ daily visitors with 99.9% uptime'
    }
  ];

  return (
    <section id="testimonials" className="py-20 px-6 bg-gradient-to-br from-slate-900 to-space-blue">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-cyber-aqua neon-text mb-4">
            Client Success Stories
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Real results from real clients who trusted us with their digital presence
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={testimonial.name}
              className="glass-panel p-8 rounded-lg relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.02 }}
            >
              <Quote className="absolute top-4 right-4 w-12 h-12 text-cyber-aqua/20" />
              
              <div className="flex items-start space-x-4 mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover cyber-border"
                />
                <div className="flex-1">
                  <h3 className="text-xl font-orbitron font-bold text-electric-yellow">
                    {testimonial.name}
                  </h3>
                  <p className="text-cyber-aqua text-sm">{testimonial.role}</p>
                  <p className="text-text-light/60 text-xs">{testimonial.company}</p>
                </div>
              </div>

              <div className="flex items-center space-x-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-electric-yellow text-electric-yellow" />
                ))}
              </div>

              <p className="text-text-light mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              <div className="border-t border-cyber-aqua/30 pt-4 space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-text-light/60 text-sm">Project:</span>
                  <span className="text-neon-pink text-sm font-medium">{testimonial.project}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-text-light/60 text-sm">Result:</span>
                  <span className="text-cyber-aqua text-sm font-medium">{testimonial.result}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Stats */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-16"
        >
          {[
            { value: '2+', label: 'Active Clients' },
            { value: '100%', label: 'Client Satisfaction' },
            { value: '99.9%', label: 'Uptime Guarantee' },
            { value: '24/7', label: 'Support Available' }
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              className="glass-panel p-6 rounded-lg text-center"
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-orbitron font-bold text-cyber-aqua mb-2">
                {stat.value}
              </div>
              <div className="text-text-light text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;