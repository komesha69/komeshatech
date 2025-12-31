import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Globe, Code, Server, Phone, Home, Info } from 'lucide-react';
import komeshaLogo from '@/assets/komesha-logo.png';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout = ({ children }: LayoutProps) => {
  const location = useLocation();

  const navItems = [
    { path: '/', label: 'Home', icon: Home },
    { path: '/web-development', label: 'Web Development', icon: Globe },
    { path: '/software-development', label: 'Software', icon: Code },
    { path: '/hosting', label: 'Hosting', icon: Server },
    { path: '/about', label: 'About', icon: Info },
    { path: '/contact', label: 'Contact', icon: Phone },
  ];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="h-screen w-screen overflow-hidden bg-space-blue flex flex-col">
      {/* Fixed Navigation */}
      <nav className="flex-shrink-0 glass-panel border-b border-cyber-aqua/20">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link to="/" className="flex items-center space-x-2">
              <img src={komeshaLogo} alt="Komesha Tech" className="h-8 w-8" />
              <span className="font-orbitron font-bold text-cyber-aqua text-lg hidden sm:block">
                KOMESHA TECH
              </span>
            </Link>

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`px-4 py-2 rounded-lg font-medium text-sm transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-cyber-aqua/20 text-cyber-aqua'
                      : 'text-text-light hover:text-cyber-aqua hover:bg-cyber-aqua/10'
                  }`}
                >
                  {item.label}
                </Link>
              ))}
            </div>

            {/* Mobile Navigation */}
            <div className="flex lg:hidden items-center space-x-1 overflow-x-auto">
              {navItems.map((item) => (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`p-2 rounded-lg transition-all duration-300 ${
                    isActive(item.path)
                      ? 'bg-cyber-aqua/20 text-cyber-aqua'
                      : 'text-text-light hover:text-cyber-aqua'
                  }`}
                  title={item.label}
                >
                  <item.icon className="w-5 h-5" />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </nav>

      {/* Page Content - Fixed height, no scroll on main container */}
      <main className="flex-1 overflow-auto">
        <motion.div
          key={location.pathname}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.3 }}
          className="h-full"
        >
          {children}
        </motion.div>
      </main>

      {/* Fixed Footer */}
      <footer className="flex-shrink-0 glass-panel border-t border-cyber-aqua/20 py-3 px-4">
        <div className="container mx-auto flex flex-col sm:flex-row items-center justify-between text-xs text-text-light/60">
          <span>© {new Date().getFullYear()} Komesha Tech. All rights reserved.</span>
          <div className="flex items-center space-x-4 mt-2 sm:mt-0">
            <Link to="/privacy-policy" className="hover:text-cyber-aqua transition-colors">Privacy</Link>
            <Link to="/terms-of-service" className="hover:text-cyber-aqua transition-colors">Terms</Link>
            <a href="tel:+255656899969" className="text-cyber-aqua hover:text-cyber-aqua/80">0656 899 969</a>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
