import React from 'react';
import { Shield, Lock, Clock, Award, CheckCircle, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

const TrustBadges = () => {
  const badges = [
    {
      icon: Shield,
      text: 'SSL Secured',
      subtext: 'Encrypted Connection'
    },
    {
      icon: Clock,
      text: '99.9% Uptime',
      subtext: 'Always Available'
    },
    {
      icon: Award,
      text: 'Licensed Business',
      subtext: 'Registered in TZ'
    },
    {
      icon: CheckCircle,
      text: '30-Day Guarantee',
      subtext: 'Money Back'
    },
    {
      icon: Zap,
      text: 'Fast Support',
      subtext: '24/7 Available'
    },
    {
      icon: Lock,
      text: 'Data Protected',
      subtext: 'Privacy Compliant'
    }
  ];

  return (
    <div className="py-6 md:py-8 px-4 bg-space-blue/30">
      <div className="container mx-auto max-w-7xl">
        <div className="grid grid-cols-3 md:grid-cols-6 gap-2 md:gap-3">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.text}
              className="flex flex-col items-center justify-center p-2 md:p-3 glass-panel rounded-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.03 }}
              whileHover={{ scale: 1.05 }}
            >
              <badge.icon className="w-5 h-5 md:w-6 md:h-6 text-cyber-aqua mb-1" />
              <div className="text-center">
                <div className="text-text-light font-semibold text-[10px] md:text-xs">{badge.text}</div>
                <div className="text-text-light/60 text-[8px] md:text-[10px] hidden md:block">{badge.subtext}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default TrustBadges;