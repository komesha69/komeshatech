import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useToast } from '@/hooks/use-toast';
import { z } from 'zod';

interface ContactFormProps {
  onSubmit?: (data: any) => void;
}

// Validation schema with security best practices
const contactSchema = z.object({
  name: z.string()
    .trim()
    .min(2, "Name must be at least 2 characters")
    .max(100, "Name must be less than 100 characters")
    .regex(/^[a-zA-Z\s'-]+$/, "Name can only contain letters, spaces, hyphens, and apostrophes"),
  email: z.string()
    .trim()
    .email("Please enter a valid email address")
    .max(255, "Email must be less than 255 characters"),
  subject: z.string()
    .trim()
    .min(3, "Subject must be at least 3 characters")
    .max(200, "Subject must be less than 200 characters"),
  message: z.string()
    .trim()
    .min(10, "Message must be at least 10 characters")
    .max(2000, "Message must be less than 2000 characters")
});

const ContactForm = ({ onSubmit }: ContactFormProps) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    
    // Validate form data
    try {
      contactSchema.parse(formData);
    } catch (error) {
      if (error instanceof z.ZodError) {
        const fieldErrors: Record<string, string> = {};
        error.errors.forEach((err) => {
          if (err.path[0]) {
            fieldErrors[err.path[0] as string] = err.message;
          }
        });
        setErrors(fieldErrors);
        return;
      }
    }

    setIsLoading(true);

    try {
      // Prepare data for WhatsApp with proper encoding
      const whatsappMessage = encodeURIComponent(
        `New Contact Form Submission:\n\n` +
        `Name: ${formData.name}\n` +
        `Email: ${formData.email}\n` +
        `Subject: ${formData.subject}\n\n` +
        `Message:\n${formData.message}`
      );
      
      // Open WhatsApp
      window.open(`https://wa.me/255656899969?text=${whatsappMessage}`, '_blank');
      
      toast({
        title: "Redirecting to WhatsApp",
        description: "Your message has been prepared. Please send it via WhatsApp to complete your inquiry.",
      });

      setFormData({ name: '', email: '', subject: '', message: '' });
      
      if (onSubmit) {
        onSubmit(formData);
      }
    } catch (error) {
      toast({
        title: "Failed to process message",
        description: "Please try again or contact us directly via email.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value
    });
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-text-light text-sm font-medium mb-2">
            Name *
          </label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-space-blue/50 border rounded-lg text-text-light placeholder-text-light/50 focus:border-cyber-aqua focus:outline-none transition-colors disabled:opacity-50 ${
              errors.name ? 'border-red-500' : 'border-cyber-aqua/30'
            }`}
            placeholder="Your name"
            maxLength={100}
          />
          {errors.name && (
            <p className="text-red-400 text-xs mt-1">{errors.name}</p>
          )}
        </div>
        <div>
          <label className="block text-text-light text-sm font-medium mb-2">
            Email *
          </label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            disabled={isLoading}
            className={`w-full px-4 py-3 bg-space-blue/50 border rounded-lg text-text-light placeholder-text-light/50 focus:border-cyber-aqua focus:outline-none transition-colors disabled:opacity-50 ${
              errors.email ? 'border-red-500' : 'border-cyber-aqua/30'
            }`}
            placeholder="your@email.com"
            maxLength={255}
          />
          {errors.email && (
            <p className="text-red-400 text-xs mt-1">{errors.email}</p>
          )}
        </div>
      </div>

      <div>
        <label className="block text-text-light text-sm font-medium mb-2">
          Subject *
        </label>
        <input
          type="text"
          name="subject"
          value={formData.subject}
          onChange={handleChange}
          disabled={isLoading}
          className={`w-full px-4 py-3 bg-space-blue/50 border rounded-lg text-text-light placeholder-text-light/50 focus:border-cyber-aqua focus:outline-none transition-colors disabled:opacity-50 ${
            errors.subject ? 'border-red-500' : 'border-cyber-aqua/30'
          }`}
          placeholder="Project discussion"
          maxLength={200}
        />
        {errors.subject && (
          <p className="text-red-400 text-xs mt-1">{errors.subject}</p>
        )}
      </div>

      <div>
        <label className="block text-text-light text-sm font-medium mb-2">
          Message * ({formData.message.length}/2000)
        </label>
        <textarea
          name="message"
          value={formData.message}
          onChange={handleChange}
          disabled={isLoading}
          rows={5}
          className={`w-full px-4 py-3 bg-space-blue/50 border rounded-lg text-text-light placeholder-text-light/50 focus:border-cyber-aqua focus:outline-none transition-colors resize-none disabled:opacity-50 ${
            errors.message ? 'border-red-500' : 'border-cyber-aqua/30'
          }`}
          placeholder="Tell me about your project..."
          maxLength={2000}
        />
        {errors.message && (
          <p className="text-red-400 text-xs mt-1">{errors.message}</p>
        )}
      </div>

      <motion.button
        type="submit"
        disabled={isLoading}
        className="w-full cyber-button text-space-blue font-semibold py-4 rounded-lg text-lg transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
        whileHover={!isLoading ? { scale: 1.02 } : {}}
        whileTap={!isLoading ? { scale: 0.98 } : {}}
      >
        {isLoading ? 'Processing...' : 'Send via WhatsApp'}
      </motion.button>
      
      <p className="text-text-light/60 text-xs text-center">
        Your message will be sent securely via WhatsApp
      </p>
    </form>
  );
};

export default ContactForm;
