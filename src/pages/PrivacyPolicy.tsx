import React from 'react';
import { motion } from 'framer-motion';
import Navigation from '../components/Navigation';
import Footer from '../components/Footer';
import SEO from '../components/SEO';
import { Shield } from 'lucide-react';

const PrivacyPolicy = () => {
  return (
    <div className="min-h-screen bg-space-blue text-text-light">
      <SEO 
        title="Privacy Policy - Komesha Tech"
        description="Privacy Policy for Komesha Tech web hosting and development services"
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
              <Shield className="w-12 h-12 text-cyber-aqua mr-4" />
              <h1 className="text-4xl md:text-5xl font-orbitron font-bold text-cyber-aqua">
                Privacy Policy
              </h1>
            </div>
            
            <p className="text-text-light/60 mb-8">Last updated: {new Date().toLocaleDateString()}</p>

            <div className="space-y-8 text-text-light">
              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  1. Information We Collect
                </h2>
                <p className="mb-4">
                  We collect information that you provide directly to us when using our services, including:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Name, email address, phone number, and billing information</li>
                  <li>Domain names and hosting account details</li>
                  <li>Website content and data you upload to our servers</li>
                  <li>Communication records when you contact our support team</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  2. How We Use Your Information
                </h2>
                <p className="mb-4">
                  We use the information we collect to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Provide, maintain, and improve our hosting and development services</li>
                  <li>Process your transactions and send you related information</li>
                  <li>Send you technical notices, updates, and support messages</li>
                  <li>Respond to your comments, questions, and customer service requests</li>
                  <li>Monitor and analyze trends, usage, and activities</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  3. Information Sharing and Disclosure
                </h2>
                <p className="mb-4">
                  We do not sell, trade, or rent your personal information to third parties. We may share your information only in these situations:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>With your consent or at your direction</li>
                  <li>With service providers who assist in our operations (under strict confidentiality agreements)</li>
                  <li>To comply with legal obligations or respond to lawful requests</li>
                  <li>To protect the rights, property, and safety of Komesha Tech and our users</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  4. Data Security
                </h2>
                <p>
                  We implement appropriate technical and organizational measures to protect your personal information against unauthorized access, alteration, disclosure, or destruction. This includes SSL encryption, secure servers, regular security audits, and limited access to personal data.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  5. Data Retention
                </h2>
                <p>
                  We retain your personal information for as long as necessary to provide our services and fulfill the purposes outlined in this policy. When you cancel your account, we securely delete your data within 30 days, unless required by law to retain it longer.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  6. Your Rights
                </h2>
                <p className="mb-4">
                  You have the right to:
                </p>
                <ul className="list-disc list-inside space-y-2 ml-4">
                  <li>Access and receive a copy of your personal information</li>
                  <li>Request correction of inaccurate or incomplete data</li>
                  <li>Request deletion of your personal information</li>
                  <li>Opt-out of marketing communications</li>
                  <li>Lodge a complaint with a data protection authority</li>
                </ul>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  7. Cookies and Tracking
                </h2>
                <p>
                  We use cookies and similar tracking technologies to improve your experience on our website. You can control cookies through your browser settings. However, disabling cookies may limit some functionality of our services.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  8. Changes to This Policy
                </h2>
                <p>
                  We may update this Privacy Policy from time to time. We will notify you of any changes by posting the new policy on this page and updating the "Last updated" date. We encourage you to review this policy periodically.
                </p>
              </section>

              <section>
                <h2 className="text-2xl font-orbitron font-bold text-electric-yellow mb-4">
                  9. Contact Us
                </h2>
                <p className="mb-4">
                  If you have any questions about this Privacy Policy, please contact us:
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

export default PrivacyPolicy;