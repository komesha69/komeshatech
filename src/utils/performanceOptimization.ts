
import React from 'react';

/**
 * Performance Optimization Utilities
 * These utilities help improve the website's performance and user experience
 */

// Image optimization helper
export const optimizeImage = (src: string, width?: number, height?: number) => {
  // This function can be used to optimize images
  // For now, it returns the original src, but can be extended with image CDN optimization
  if (width || height) {
    // Add query parameters for image resizing if using a CDN like Cloudinary
    const params = new URLSearchParams();
    if (width) params.append('w', width.toString());
    if (height) params.append('h', height.toString());
    return `${src}?${params.toString()}`;
  }
  return src;
};

// Lazy loading helper for components
export const lazyLoad = (importFunc: () => Promise<any>) => {
  return React.lazy(importFunc);
};

// Debounce function for performance optimization
export const debounce = <T extends (...args: any[]) => any>(
  func: T,
  wait: number
): ((...args: Parameters<T>) => void) => {
  let timeout: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeout);
    timeout = setTimeout(() => func(...args), wait);
  };
};

// Throttle function for scroll events
export const throttle = <T extends (...args: any[]) => any>(
  func: T,
  limit: number
): ((...args: Parameters<T>) => void) => {
  let inThrottle: boolean;
  return (...args: Parameters<T>) => {
    if (!inThrottle) {
      func(...args);
      inThrottle = true;
      setTimeout(() => (inThrottle = false), limit);
    }
  };
};

// Web Vitals tracking (placeholder for Google Analytics)
export const trackWebVitals = () => {
  // This can be integrated with Google Analytics or other analytics services
  console.log('Web Vitals tracking initialized');
  
  // Example: Track Largest Contentful Paint (LCP)
  if ('PerformanceObserver' in window) {
    const observer = new PerformanceObserver((list) => {
      for (const entry of list.getEntries()) {
        if (entry.entryType === 'largest-contentful-paint') {
          console.log('LCP:', entry.startTime);
          // Send to analytics service
        }
      }
    });
    observer.observe({ entryTypes: ['largest-contentful-paint'] });
  }
};

// Preload critical resources
export const preloadCriticalResources = () => {
  const criticalImages = [
    '/lovable-uploads/6fee4d76-4d68-424d-b221-db24fb442e85.png', // Profile image
    '/lovable-uploads/16cd0761-ef74-4817-bc53-a2bdb15ac48b.png', // Logo
  ];

  criticalImages.forEach((src) => {
    const link = document.createElement('link');
    link.rel = 'preload';
    link.as = 'image';
    link.href = src;
    document.head.appendChild(link);
  });
};

// Service Worker registration (for caching)
export const registerServiceWorker = async () => {
  if ('serviceWorker' in navigator) {
    try {
      const registration = await navigator.serviceWorker.register('/sw.js');
      console.log('Service Worker registered:', registration);
    } catch (error) {
      console.log('Service Worker registration failed:', error);
    }
  }
};

// Bundle size analyzer helper
export const analyzeBundleSize = () => {
  if (process.env.NODE_ENV === 'development') {
    // This would integrate with webpack-bundle-analyzer in a real setup
    console.log('Bundle analysis would run here in development mode');
  }
};

export default {
  optimizeImage,
  lazyLoad,
  debounce,
  throttle,
  trackWebVitals,
  preloadCriticalResources,
  registerServiceWorker,
  analyzeBundleSize,
};
