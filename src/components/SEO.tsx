
import React from 'react';

interface SEOProps {
  title?: string;
  description?: string;
  canonical?: string;
  image?: string;
}

const SEO = ({ 
  title = "Ismail Sufiani Komesha - Full-Stack Developer & Algorithmic Trading Expert",
  description = "Professional Full-Stack Developer from Tanzania specializing in eCommerce platforms, algorithmic trading systems, and cutting-edge web applications.",
  canonical = "https://ismailkomesha.com",
  image = "/lovable-uploads/6fee4d76-4d68-424d-b221-db24fb442e85.png"
}: SEOProps) => {
  const structuredData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Ismail Sufiani Komesha",
    "jobTitle": "Full-Stack Software Developer",
    "description": description,
    "url": canonical,
    "image": image,
    "email": "ismailsufiani@gmail.com",
    "telephone": "+255 759095869",
    "address": {
      "@type": "PostalAddress",
      "addressLocality": "Mbeya",
      "addressCountry": "Tanzania"
    },
    "alumniOf": {
      "@type": "EducationalOrganization",
      "name": "KIIT - Kalinga Institute of Technology",
      "address": {
        "@type": "PostalAddress",
        "addressCountry": "India"
      }
    },
    "knowsAbout": [
      "Full-Stack Development",
      "React.js",
      "Flask",
      "Python",
      "JavaScript",
      "TypeScript",
      "eCommerce Solutions",
      "Algorithmic Trading",
      "Web Development"
    ],
    "sameAs": [
      "https://github.com/ismailkomesha",
      "https://linkedin.com/in/ismailkomesha"
    ]
  };

  React.useEffect(() => {
    // Update document title
    document.title = title;
    
    // Update meta description
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute('content', description);
    }

    // Add structured data
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(structuredData);
    document.head.appendChild(script);

    return () => {
      // Clean up script on unmount
      document.head.removeChild(script);
    };
  }, [title, description, structuredData]);

  return null; // This component doesn't render anything
};

export default SEO;
