import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { FileText } from 'lucide-react';

const TermsOfService = () => {
  return (
    <div className="min-h-screen bg-space-blue text-text-light">
      <SEO 
        title="Terms of Service - Komesha Tech"
        description="Terms of Service for Komesha Tech web hosting and development services"
      />
      <Navigation />
      
      <section className="py-20 px-6">
        <div className="container mx-auto max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-panel p-8 md:p-12 rounded-lg"
          >
            <div className="flex items-center mb-8">
              <FileText className="w-12 h-12 text-neon-pink mr-4" />
              <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-neon-pink">
                Terms of Service
              </h1>
            </div>
            
            <p className="text-text-light/60 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="space-y-8 text-text-light">
              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  1. Acceptance of Terms
                </h2>
                <p>
                  By accessing and using Komesha Tech services, you accept and agree to be bound by these Terms of Service. If you do not agree to these terms, please do not use our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  2. Services Description
                </h2>
                <p className="mb-4">
                  Komesha Tech provides the following services:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Web hosting services with various storage and bandwidth packages</li>
                  <li>Domain registration and management</li>
                  <li>Custom website development and design</li>
                  <li>E-commerce platform development</li>
                  <li>Website maintenance and technical support</li>
                  <li>Web development training</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  3. Account Registration
                </h2>
                <p className="mb-4">
                  To use our services, you must:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide accurate, current, and complete information</li>
                  <li>Maintain the security of your account credentials</li>
                  <li>Notify us immediately of any unauthorized access</li>
                  <li>Be at least 18 years old or have parental/guardian consent</li>
                  <li>Accept responsibility for all activities under your account</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  4. Payment Terms
                </h2>
                <p className="mb-4">
                  Payment terms for our services:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Hosting services are billed annually in advance</li>
                  <li>Development projects require 50% upfront payment before work begins</li>
                  <li>Payments are non-refundable after 30 days from purchase</li>
                  <li>Late payments may result in service suspension</li>
                  <li>All prices are in Tanzanian Shillings (TZS) unless stated otherwise</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  5. Refund Policy
                </h2>
                <p>
                  We offer a 30-day money-back guarantee for hosting services. If you're not satisfied within the first 30 days, contact us for a full refund. Custom development work is non-refundable once started, but we offer unlimited revisions during the agreed project timeline.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  6. Acceptable Use Policy
                </h2>
                <p className="mb-4">
                  You agree not to use our services for:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Illegal activities or content that violates laws</li>
                  <li>Malware, viruses, or malicious code distribution</li>
                  <li>Spam, phishing, or fraudulent activities</li>
                  <li>Copyright or trademark infringement</li>
                  <li>Adult content, hate speech, or harassment</li>
                  <li>Resource-intensive applications that affect server performance</li>
                </ul>
                <p className="mt-4">
                  Violation of this policy may result in immediate service termination without refund.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  7. Service Level Agreement (SLA)
                </h2>
                <p className="mb-4">
                  We guarantee:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>99.9% uptime for hosting services</li>
                  <li>24/7 technical support availability</li>
                  <li>Daily automated backups for all hosting accounts</li>
                  <li>Free SSL certificate for all hosted websites</li>
                </ul>
                <p className="mt-4">
                  If we fail to meet the 99.9% uptime guarantee, you may be eligible for service credit equal to one month of hosting fees.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  8. Data Backup and Security
                </h2>
                <p>
                  While we perform regular backups, you are responsible for maintaining your own backup copies of your data. We are not liable for any data loss, though we will make reasonable efforts to restore data from our backups upon request.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  9. Intellectual Property
                </h2>
                <p>
                  For custom development projects, upon full payment, you own the final delivered code and design. However, we retain the right to use generic code, frameworks, and components in future projects. We may showcase your project in our portfolio unless you request otherwise.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  10. Service Termination
                </h2>
                <p className="mb-4">
                  We reserve the right to suspend or terminate services if:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>You violate these Terms of Service</li>
                  <li>Payment is not received within 7 days of due date</li>
                  <li>Your account is used for illegal or harmful activities</li>
                  <li>You provide false information during registration</li>
                </ul>
                <p className="mt-4">
                  You may cancel services at any time, but prepaid fees are non-refundable after the 30-day guarantee period.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  11. Limitation of Liability
                </h2>
                <p>
                  Komesha Tech shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use or inability to use our services. Our total liability shall not exceed the amount you paid for services in the past 12 months.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  12. Changes to Terms
                </h2>
                <p>
                  We reserve the right to modify these Terms of Service at any time. We will notify you of significant changes via email or through a notice on our website. Continued use of our services after changes constitutes acceptance of the new terms.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  13. Governing Law
                </h2>
                <p>
                  These Terms shall be governed by and construed in accordance with the laws of the United Republic of Tanzania. Any disputes shall be resolved in the courts of Tanzania.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  14. Contact Information
                </h2>
                <p className="mb-4">
                  For questions about these Terms of Service, contact us:
                </p>
                <ul className="space-y-2">
                  <li><strong>Email:</strong> ismailsufiani@gmail.com</li>
                  <li><strong>Phone:</strong> +255 656 899 969</li>
                  <li><strong>WhatsApp:</strong> +255 656 899 969</li>
                  <li><strong>Address:</strong> Mbeya, Tanzania</li>
                </ul>
              </section>
            </div>
          </motion.div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default TermsOfService;