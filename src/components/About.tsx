import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Eye } from 'lucide-react';

const About = () => {
  const [activeTab, setActiveTab] = useState('journey');

  const tabs = [
    { id: 'journey', label: 'Tech Journey' },
    { id: 'mission', label: 'Mission' },
    { id: 'values', label: 'Core Values' },
    { id: 'company', label: 'Company' },
  ];

  // Timeline in reverse chronological order (latest first)
  const timeline = [
    { year: '2025', event: 'Full-Stack Developer', description: 'Leading eCommerce solutions & advanced web applications' },
    { year: '2023', event: 'Frontend Developer', description: 'Heritage Group Ltd - Building modern web interfaces' },
    { year: '2023', event: 'University Graduate', description: 'KIIT - Kalinga Institute of Technology, India - Bachelor of Computer Application' },
    { year: '2021', event: 'IT Support Specialist Intern', description: 'Integrated Water Resource Management - System maintenance' },
    { year: '2020', event: 'Started Computer Application', description: 'KIIT - Kalinga Institute of Technology, India' },
    { year: '2019', event: 'Sales Agent', description: 'Tigo Business Tanzania - Customer relations & tech solutions' },
    { year: '2019', event: 'Advanced Level Graduate', description: 'Bagamoyo Secondary School - Science & Mathematics' },
    { year: '2016', event: 'Secondary Graduate', description: 'St. Mary\'s Mbeya Secondary School - Foundation studies' },
  ];

  const handleCVView = () => {
    // Open CV in new tab for viewing
    window.open('https://drive.google.com/file/d/1CZIur6ujvKKybbO8ST7DlYgql8PkPAj6/view?usp=sharing', '_blank');
  };

  const content = {
    journey: (
      <div className="space-y-6">
        <p className="text-base lg:text-lg text-text-light leading-relaxed">
          My journey began as a VETA PC maintenance and repair technician, where I discovered my passion 
          for solving technical problems. This hands-on foundation led me to pursue a Bachelor of Computer 
          Application from KIIT, India (graduated 2023). Today, as a full-stack software developer, I combine 
          hardware expertise with advanced programming skills to deliver comprehensive technology solutions 
          that address real business challenges.
        </p>
        <div className="space-y-4 max-h-96 overflow-y-auto">
          {timeline.map((item, index) => (
            <motion.div
              key={item.year}
              className="flex items-start space-x-4 glass-panel p-4 rounded-lg"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-cyber-aqua font-orbitron font-bold text-lg lg:text-xl min-w-[60px]">
                {item.year}
              </div>
              <div className="flex-1">
                <h4 className="text-electric-yellow font-semibold text-sm lg:text-base">{item.event}</h4>
                <p className="text-text-light text-xs lg:text-sm">{item.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
        <div className="mt-6 text-center">
          <button
            onClick={handleCVView}
            className="cyber-button px-6 py-3 text-space-blue font-semibold rounded-lg inline-flex items-center gap-2 transition-all duration-300 hover:scale-105"
          >
            <Eye className="w-4 h-4" />
            View Full CV/Resume
          </button>
        </div>
      </div>
    ),
    mission: (
      <div className="space-y-6">
        <h3 className="text-xl lg:text-2xl font-orbitron text-cyber-aqua mb-4">Building Digital Solutions</h3>
        <p className="text-base lg:text-lg text-text-light leading-relaxed">
          I specialize in creating full-stack eCommerce platforms and web applications that deliver 
          exceptional user experiences. My expertise spans from React frontends to Flask backends, 
          with a focus on scalable, secure, and user-friendly solutions.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-panel p-4 rounded-lg">
            <h4 className="text-neon-pink font-semibold mb-2">eCommerce Excellence</h4>
            <p className="text-sm text-text-light">Building secure, scalable online retail platforms</p>
          </div>
          <div className="glass-panel p-4 rounded-lg">
            <h4 className="text-electric-yellow font-semibold mb-2">Full-Stack Mastery</h4>
            <p className="text-sm text-text-light">React, Flask, and modern web technologies</p>
          </div>
        </div>
      </div>
    ),
    values: (
      <div className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 lg:gap-6">
          {[
            { title: 'Excellence', desc: 'Delivering high-quality solutions with attention to detail', color: 'cyber-aqua' },
            { title: 'Innovation', desc: 'Using cutting-edge technologies to solve real problems', color: 'neon-pink' },
            { title: 'Reliability', desc: 'Building trust through consistent and dependable work', color: 'electric-yellow' },
          ].map((value, index) => (
            <motion.div
              key={value.title}
              className="glass-panel p-4 lg:p-6 rounded-lg text-center"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
              whileHover={{ scale: 1.05 }}
            >
              <h4 className={`text-${value.color} font-orbitron font-bold text-lg lg:text-xl mb-3`}>
                {value.title}
              </h4>
              <p className="text-text-light text-xs lg:text-sm">{value.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    ),
    company: (
      <div className="space-y-6">
        <h3 className="text-xl lg:text-2xl font-orbitron text-neon-pink mb-4">About Komesha Tech</h3>
        <p className="text-base lg:text-lg text-text-light leading-relaxed mb-6">
          Founded by Ismail Sufiani Komesha, we are a registered technology company based in Tanzania, 
          specializing in web development, hosting solutions, and digital transformation for businesses of all sizes.
        </p>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="glass-panel p-6 rounded-lg">
            <h4 className="text-cyber-aqua font-orbitron font-bold mb-3 flex items-center">
              <div className="w-2 h-2 bg-cyber-aqua rounded-full mr-2 animate-pulse" />
              Our Expertise
            </h4>
            <ul className="space-y-2 text-text-light text-sm">
              <li>✓ Custom Web Development</li>
              <li>✓ E-Commerce Solutions</li>
              <li>✓ Web Hosting Services</li>
              <li>✓ Domain Registration</li>
              <li>✓ Technical Training</li>
            </ul>
          </div>

          <div className="glass-panel p-6 rounded-lg">
            <h4 className="text-electric-yellow font-orbitron font-bold mb-3 flex items-center">
              <div className="w-2 h-2 bg-electric-yellow rounded-full mr-2 animate-pulse" />
              Why Choose Us
            </h4>
            <ul className="space-y-2 text-text-light text-sm">
              <li>✓ Local Support in Tanzania</li>
              <li>✓ Affordable Pricing</li>
              <li>✓ 99.9% Uptime Guarantee</li>
              <li>✓ 24/7 Technical Support</li>
              <li>✓ No Hidden Fees</li>
            </ul>
          </div>
        </div>

        <div className="glass-panel p-6 rounded-lg bg-gradient-to-r from-cyber-aqua/10 to-neon-pink/10">
          <h4 className="text-neon-pink font-orbitron font-bold mb-3">Business Information</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-text-light text-sm">
            <div>
              <span className="text-text-light/60">Company:</span>
              <span className="ml-2 font-medium">Komesha Tech</span>
            </div>
            <div>
              <span className="text-text-light/60">Location:</span>
              <span className="ml-2 font-medium">Mbeya, Tanzania</span>
            </div>
            <div>
              <span className="text-text-light/60">Status:</span>
              <span className="ml-2 font-medium text-cyber-aqua">Licensed & Registered</span>
            </div>
            <div>
              <span className="text-text-light/60">Founded:</span>
              <span className="ml-2 font-medium">2023</span>
            </div>
          </div>
        </div>
      </div>
    ),
  };

  return (
    <section id="about" className="py-16 lg:py-20 px-4 lg:px-6">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-orbitron font-bold text-cyber-aqua neon-text mb-4">
            About Me
          </h2>
          <p className="text-lg lg:text-xl text-text-light max-w-2xl mx-auto">
            Discover the journey, mission, and values that drive my passion for technology
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12 items-center">
          {/* Profile Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="relative order-2 lg:order-1"
          >
            <div className="glass-panel p-6 lg:p-8 rounded-2xl">
              <img
                src="/lovable-uploads/6fee4d76-4d68-424d-b221-db24fb442e85.png"
                alt="Ismail Sufiani Komesha"
                className="w-full max-w-sm mx-auto rounded-lg cyber-border"
              />
              <div className="mt-6 text-center">
                <h3 className="text-xl lg:text-2xl font-orbitron font-bold text-cyber-aqua">
                  Ismail Sufiani Komesha
                </h3>
                <p className="text-neon-pink text-sm lg:text-base">Full-Stack Developer & eCommerce Specialist</p>
                <div className="mt-3 text-xs lg:text-sm text-text-light">
                  <p>📧 ismailsufiani@gmail.com</p>
                  <p>📱 +255 759095869</p>
                  <p>📍 Mbeya, Tanzania</p>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Content */}
          <div className="order-1 lg:order-2">
            {/* Tabs */}
            <div className="flex flex-wrap gap-2 mb-6 lg:mb-8">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-4 lg:px-6 py-2 lg:py-3 rounded-lg font-medium transition-all duration-300 text-sm lg:text-base ${
                    activeTab === tab.id
                      ? 'bg-cyber-aqua text-space-blue'
                      : 'glass-panel text-text-light hover:text-cyber-aqua'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.3 }}
            >
              {content[activeTab as keyof typeof content]}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
