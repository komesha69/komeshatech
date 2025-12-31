import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, Send, MessageCircle } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { toast } from 'sonner';
import Layout from '@/components/Layout';

const contactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Please enter a valid email'),
  phone: z.string().optional(),
  service: z.string().min(1, 'Please select a service'),
  message: z.string().min(10, 'Message must be at least 10 characters'),
});

type ContactFormData = z.infer<typeof contactSchema>;

const ContactPage = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>({
    resolver: zodResolver(contactSchema),
  });

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    
    // Create WhatsApp message
    const message = `New Inquiry from ${data.name}%0A%0AEmail: ${data.email}%0APhone: ${data.phone || 'Not provided'}%0AService: ${data.service}%0A%0AMessage: ${data.message}`;
    
    window.open(`https://wa.me/255656899969?text=${message}`, '_blank');
    
    toast.success('Redirecting to WhatsApp...');
    reset();
    setIsSubmitting(false);
  };

  const contactInfo = [
    { icon: Phone, label: 'Phone', value: '0656 899 969', href: 'tel:+255656899969' },
    { icon: Mail, label: 'Email', value: 'ismailsufiani@gmail.com', href: 'mailto:ismailsufiani@gmail.com' },
    { icon: MapPin, label: 'Location', value: 'Mbeya, Tanzania', href: '#' },
  ];

  const services = [
    'Web Development',
    'Software Development',
    'Web Hosting',
    'Domain Registration',
    'Website Maintenance',
    'Other'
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
              Contact Us
            </h1>
            <p className="text-text-light/70">Let's discuss your project</p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="glass-panel p-6 rounded-xl"
            >
              <h2 className="text-lg font-orbitron text-electric-yellow mb-4">Send a Message</h2>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <div>
                  <input
                    {...register('name')}
                    placeholder="Your Name"
                    className="w-full px-4 py-2 bg-space-blue/50 border border-cyber-aqua/30 rounded-lg text-text-light placeholder-text-light/40 focus:border-cyber-aqua focus:outline-none text-sm"
                  />
                  {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name.message}</p>}
                </div>

                <div>
                  <input
                    {...register('email')}
                    placeholder="Email Address"
                    type="email"
                    className="w-full px-4 py-2 bg-space-blue/50 border border-cyber-aqua/30 rounded-lg text-text-light placeholder-text-light/40 focus:border-cyber-aqua focus:outline-none text-sm"
                  />
                  {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email.message}</p>}
                </div>

                <div>
                  <input
                    {...register('phone')}
                    placeholder="Phone Number (Optional)"
                    className="w-full px-4 py-2 bg-space-blue/50 border border-cyber-aqua/30 rounded-lg text-text-light placeholder-text-light/40 focus:border-cyber-aqua focus:outline-none text-sm"
                  />
                </div>

                <div>
                  <select
                    {...register('service')}
                    className="w-full px-4 py-2 bg-space-blue/50 border border-cyber-aqua/30 rounded-lg text-text-light focus:border-cyber-aqua focus:outline-none text-sm"
                  >
                    <option value="">Select a Service</option>
                    {services.map((service) => (
                      <option key={service} value={service}>{service}</option>
                    ))}
                  </select>
                  {errors.service && <p className="text-red-400 text-xs mt-1">{errors.service.message}</p>}
                </div>

                <div>
                  <textarea
                    {...register('message')}
                    placeholder="Tell us about your project..."
                    rows={4}
                    className="w-full px-4 py-2 bg-space-blue/50 border border-cyber-aqua/30 rounded-lg text-text-light placeholder-text-light/40 focus:border-cyber-aqua focus:outline-none text-sm resize-none"
                  />
                  {errors.message && <p className="text-red-400 text-xs mt-1">{errors.message.message}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full cyber-button text-space-blue font-semibold py-3 rounded-lg flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  {isSubmitting ? 'Sending...' : 'Send via WhatsApp'}
                </button>
              </form>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
              className="space-y-4"
            >
              {/* Quick Contact */}
              <div className="glass-panel p-6 rounded-xl">
                <h2 className="text-lg font-orbitron text-neon-pink mb-4">Quick Contact</h2>
                <div className="space-y-3">
                  {contactInfo.map((info) => (
                    <a
                      key={info.label}
                      href={info.href}
                      className="flex items-center space-x-3 p-3 bg-space-blue/30 rounded-lg hover:bg-space-blue/50 transition-colors"
                    >
                      <info.icon className="w-5 h-5 text-cyber-aqua" />
                      <div>
                        <div className="text-xs text-text-light/60">{info.label}</div>
                        <div className="text-sm text-text-light">{info.value}</div>
                      </div>
                    </a>
                  ))}
                </div>
              </div>

              {/* WhatsApp Direct */}
              <div className="glass-panel p-6 rounded-xl text-center">
                <MessageCircle className="w-8 h-8 text-green-500 mx-auto mb-3" />
                <h3 className="text-lg font-orbitron text-electric-yellow mb-2">Prefer WhatsApp?</h3>
                <p className="text-text-light/70 text-sm mb-4">
                  Get instant response on WhatsApp
                </p>
                <button
                  onClick={() => window.open('https://wa.me/255656899969?text=Hello, I would like to discuss a project', '_blank')}
                  className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-3 rounded-lg transition-colors flex items-center justify-center gap-2"
                >
                  <MessageCircle className="w-4 h-4" />
                  Chat on WhatsApp
                </button>
              </div>

              {/* Availability */}
              <div className="glass-panel p-4 rounded-xl text-center">
                <div className="flex items-center justify-center space-x-2 mb-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-500 font-semibold text-sm">Available Now</span>
                </div>
                <p className="text-text-light/60 text-xs">
                  Typical response time: within 1 hour
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default ContactPage;
