
import React from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = '0656899969';
  const whatsappLink = `https://wa.me/212656899969`;

  return (
    <footer className="bg-space-blue border-t border-cyber-aqua/20 py-3 md:py-4 px-4 md:px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Mobile View - Single Line */}
        <div className="md:hidden flex items-center justify-center gap-2 flex-wrap">
          <p className="text-text-light/50 text-xs whitespace-nowrap">
            © {currentYear} Komesha Tech
          </p>
          <span className="text-cyber-aqua/30">•</span>
          <Link
            to="/privacy-policy"
            className="text-text-light/50 hover:text-cyber-aqua transition-colors text-xs"
          >
            Privacy
          </Link>
          <span className="text-cyber-aqua/30">•</span>
          <Link
            to="/terms-of-service"
            className="text-text-light/50 hover:text-cyber-aqua transition-colors text-xs"
          >
            Terms
          </Link>
          <span className="text-cyber-aqua/30">•</span>
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-1 text-cyber-aqua hover:text-neon-pink transition-colors text-xs font-medium group"
            title="Contact on WhatsApp"
          >
            <MessageCircle size={14} className="group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">{whatsappNumber}</span>
          </a>
        </div>

        {/* Desktop View - Spread Layout */}
        <div className="hidden md:flex items-center justify-between">
          {/* Left - Copyright */}
          <p className="text-text-light/60 text-sm">
            © {currentYear} Komesha Tech. All rights reserved.
          </p>

          {/* Center - Links */}
          <div className="flex items-center gap-6">
            <Link
              to="/privacy-policy"
              className="text-text-light/60 hover:text-cyber-aqua transition-colors text-sm"
            >
              Privacy Policy
            </Link>
            <Link
              to="/terms-of-service"
              className="text-text-light/60 hover:text-cyber-aqua transition-colors text-sm"
            >
              Terms of Service
            </Link>
          </div>

          {/* Right - WhatsApp Contact */}
          <a
            href={whatsappLink}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyber-aqua/10 border border-cyber-aqua/30 hover:border-cyber-aqua/80 text-cyber-aqua hover:text-neon-pink hover:bg-neon-pink/10 transition-all duration-300 text-sm font-medium group"
            title="Contact on WhatsApp"
          >
            <MessageCircle size={16} className="group-hover:scale-110 transition-transform" />
            <span>{whatsappNumber}</span>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
