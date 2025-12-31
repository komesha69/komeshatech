import React from 'react';
import { motion } from 'framer-motion';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from 'lucide-react';

const FAQ = () => {
  const faqs = [
    {
      question: 'What services do you offer?',
      answer: 'We offer comprehensive web solutions including web hosting, domain registration, custom website development, e-commerce platforms, and ongoing maintenance & support. We also provide web development training for those interested in learning.'
    },
    {
      question: 'How long does it take to build a website?',
      answer: 'Timeline varies based on project complexity. A basic business website takes 1-2 weeks, while complex e-commerce platforms may take 4-8 weeks. We provide detailed timelines during consultation and keep you updated throughout the process.'
    },
    {
      question: 'Do you provide hosting and domain services?',
      answer: 'Yes! We offer reliable web hosting plans starting from TZS 100,000/year with NVMe SSD storage, unlimited bandwidth, and 24/7 support. Domain registration is available for TZS 35,000 for any extension.'
    },
    {
      question: 'What is your refund policy?',
      answer: 'We offer a 30-day money-back guarantee on hosting services. If you\'re not satisfied with our service within the first 30 days, we\'ll provide a full refund, no questions asked. For development projects, we offer unlimited revisions during the agreed timeline.'
    },
    {
      question: 'Do you offer maintenance and support after launch?',
      answer: 'Absolutely! All our hosting plans include free 24/7 support. For custom development projects, we offer maintenance packages starting from TZS 50,000/month, which includes updates, security patches, backups, and technical support.'
    },
    {
      question: 'Can you migrate my existing website?',
      answer: 'Yes, we provide free website migration services for all hosting plans. Our team will handle the entire migration process, ensuring zero downtime and data integrity. This includes transferring files, databases, and email accounts.'
    },
    {
      question: 'What payment methods do you accept?',
      answer: 'We accept multiple payment methods including M-Pesa, Tigopesa, Airtel Money, bank transfers, and cash payments. For international clients, we can arrange PayPal or bank wire transfers.'
    },
    {
      question: 'Do you offer SSL certificates?',
      answer: 'Yes, all our hosting plans include free SSL certificate installation. SSL ensures your website is secure, builds trust with visitors, and improves your SEO rankings. We handle the entire setup process.'
    },
    {
      question: 'Can you help with SEO and digital marketing?',
      answer: 'Yes, all our websites are built with SEO best practices. We offer additional SEO optimization services and digital marketing consultation to help improve your online visibility and reach your target audience effectively.'
    },
    {
      question: 'What makes Komesha Tech different?',
      answer: 'We combine technical expertise with personalized service. Unlike large agencies, you work directly with experienced developers. We offer competitive pricing tailored for Tanzanian businesses, with local support in Swahili and English, ensuring fast response times and understanding of local market needs.'
    }
  ];

  return (
    <section id="faq" className="py-20 px-6 bg-gradient-to-br from-space-blue to-slate-900">
      <div className="container mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <div className="flex items-center justify-center mb-6">
            <HelpCircle className="w-12 h-12 text-electric-yellow mr-3" />
            <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-electric-yellow neon-text">
              FAQ
            </h2>
          </div>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Common questions about our services, pricing, and process
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="glass-panel p-8 rounded-lg"
        >
          <Accordion type="single" collapsible className="w-full space-y-4">
            {faqs.map((faq, index) => (
              <AccordionItem key={index} value={`item-${index}`} className="border-b border-cyber-aqua/30">
                <AccordionTrigger className="text-left text-cyber-aqua hover:text-electric-yellow transition-colors font-medium">
                  {faq.question}
                </AccordionTrigger>
                <AccordionContent className="text-text-light leading-relaxed">
                  {faq.answer}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-12 text-center glass-panel p-6 rounded-lg"
        >
          <p className="text-text-light mb-4">
            Still have questions? We're here to help!
          </p>
          <button
            onClick={() => window.open('https://wa.me/255656899969?text=Hello, I have some questions about your services', '_blank')}
            className="cyber-button px-8 py-3 text-space-blue font-semibold rounded-lg transition-all duration-300 hover:scale-105"
          >
            Contact Us on WhatsApp
          </button>
        </motion.div>
      </div>
    </section>
  );
};

export default FAQ;