
import React from 'react';
import { motion } from 'framer-motion';

interface SkeletonLoaderProps {
  variant?: 'card' | 'text' | 'avatar' | 'button';
  className?: string;
  lines?: number;
}

const SkeletonLoader = ({ variant = 'card', className = '', lines = 3 }: SkeletonLoaderProps) => {
  const shimmer = {
    animate: {
      backgroundPosition: ['200% 0', '-200% 0'],
    },
    transition: {
      duration: 2,
      repeat: Infinity,
      ease: "linear" as const,
    },
  };

  const baseClasses = "bg-gradient-to-r from-gray-800 via-gray-700 to-gray-800 bg-[length:200%_100%] animate-pulse";

  switch (variant) {
    case 'avatar':
      return (
        <motion.div
          className={`w-12 h-12 rounded-full ${baseClasses} ${className}`}
          {...shimmer}
        />
      );
    
    case 'button':
      return (
        <motion.div
          className={`h-10 rounded-lg ${baseClasses} ${className}`}
          {...shimmer}
        />
      );
    
    case 'text':
      return (
        <div className={`space-y-2 ${className}`}>
          {Array.from({ length: lines }).map((_, i) => (
            <motion.div
              key={i}
              className={`h-4 rounded ${baseClasses}`}
              style={{ width: `${Math.random() * 40 + 60}%` }}
              {...shimmer}
            />
          ))}
        </div>
      );
    
    case 'card':
    default:
      return (
        <div className={`glass-panel p-6 rounded-lg space-y-4 ${className}`}>
          <motion.div className={`h-6 rounded ${baseClasses}`} {...shimmer} />
          <motion.div className={`h-4 rounded ${baseClasses} w-3/4`} {...shimmer} />
          <motion.div className={`h-4 rounded ${baseClasses} w-1/2`} {...shimmer} />
        </div>
      );
  }
};

export default SkeletonLoader;
