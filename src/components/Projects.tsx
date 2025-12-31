
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Github, ArrowUp } from 'lucide-react';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);
  const [filter, setFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'Heritage Group E-Commerce',
      category: 'web',
      tech: ['React', 'Firebase', 'Tailwind CSS'],
      description: 'Modern e-commerce platform with real-time inventory management',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: 'https://www.heritagegrouptz.com',
      features: ['Real-time inventory', 'Payment integration', 'Admin dashboard', 'Mobile responsive']
    },
    {
      id: 2,
      title: 'Xmation Media',
      category: 'web',
      tech: ['Flask', 'React', 'MariaDB', 'Bootstrap'],
      description: 'Digital platform for posting latest news and media content',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: 'https://www.xmationmedia.co.tz',
      features: ['News management', 'Media uploads', 'User authentication', 'Content moderation']
    },
    {
      id: 3,
      title: 'Portfolio Analytics Dashboard',
      category: 'analytics',
      tech: ['React', 'D3.js', 'Flask', 'PostgreSQL'],
      description: 'Interactive dashboard for portfolio performance analysis',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: '#',
      features: ['Real-time charts', 'Performance metrics', 'Risk analysis', 'Export reports']
    },
    {
      id: 4,
      title: 'AI-Powered Trading Bot',
      category: 'trading',
      tech: ['Python', 'TensorFlow', 'MT5', 'Docker'],
      description: 'Machine learning trading bot with sentiment analysis',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: '#',
      features: ['ML predictions', 'Sentiment analysis', 'Auto-scaling', 'Cloud deployment']
    },
    {
      id: 5,
      title: 'Task Management System',
      category: 'web',
      tech: ['React', 'Node.js', 'MongoDB', 'Socket.io'],
      description: 'Collaborative task management with real-time updates',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: '#',
      features: ['Real-time collaboration', 'File sharing', 'Team management', 'Mobile app']
    },
    {
      id: 6,
      title: 'Market Data Visualization',
      category: 'analytics',
      tech: ['React', 'Recharts', 'WebSocket', 'Redis'],
      description: 'Real-time market data visualization with advanced charting',
      image: '/lovable-uploads/687a2536-9768-4125-92b3-57700bdec833.png',
      github: '#',
      live: '#',
      features: ['Live data feeds', 'Custom indicators', 'Multi-market support', 'Alert system']
    },
  ];

  const categories = [
    { id: 'all', label: 'All Projects' },
    { id: 'web', label: 'Web Development' },
    { id: 'trading', label: 'Trading Systems' },
    { id: 'analytics', label: 'Analytics' },
  ];

  const filteredProjects = filter === 'all' 
    ? projects 
    : projects.filter(project => project.category === filter);

  return (
    <section id="projects" className="py-20 px-6">
      <div className="container mx-auto max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-16"
        >
          <h2 className="text-4xl md:text-6xl font-orbitron font-bold text-electric-yellow neon-text mb-4">
            Projects Showcase
          </h2>
          <p className="text-xl text-text-light max-w-2xl mx-auto">
            Explore my latest work in web development, trading systems, and data analytics
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setFilter(category.id)}
              className={`px-6 py-3 rounded-lg font-medium transition-all duration-300 ${
                filter === category.id
                  ? 'bg-electric-yellow text-space-blue'
                  : 'glass-panel text-text-light hover:text-electric-yellow'
              }`}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
          layout
        >
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              layout
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel rounded-lg overflow-hidden cursor-pointer group"
              whileHover={{ 
                scale: 1.05, 
                rotateY: 5,
                boxShadow: '0 20px 40px rgba(0, 255, 240, 0.2)' 
              }}
              onClick={() => setSelectedProject(project)}
            >
              <div className="relative overflow-hidden">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-48 object-cover transition-transform duration-300 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-space-blue/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-orbitron font-bold text-cyber-aqua mb-2">
                  {project.title}
                </h3>
                <p className="text-text-light text-sm mb-4 line-clamp-2">
                  {project.description}
                </p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-2 py-1 bg-neon-pink/20 text-neon-pink rounded text-xs font-jetbrains"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex space-x-2">
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.github, '_blank');
                      }}
                      className="p-2 bg-cyber-aqua/20 text-cyber-aqua rounded hover:bg-cyber-aqua/30 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                    </button>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        window.open(project.live, '_blank');
                      }}
                      className="p-2 bg-electric-yellow/20 text-electric-yellow rounded hover:bg-electric-yellow/30 transition-colors"
                    >
                      <ArrowUp className="w-4 h-4 rotate-45" />
                    </button>
                  </div>
                  <span className="text-xs text-text-light/60 font-jetbrains uppercase">
                    {project.category}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* Project Modal */}
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-6"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="glass-panel rounded-lg max-w-2xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <h3 className="text-2xl font-orbitron font-bold text-cyber-aqua">
                    {selectedProject.title}
                  </h3>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="text-text-light hover:text-cyber-aqua"
                  >
                    ✕
                  </button>
                </div>
                
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-64 object-cover rounded-lg mb-4"
                />
                
                <p className="text-text-light mb-6">
                  {selectedProject.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-lg font-semibold text-electric-yellow mb-3">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-2 gap-2">
                    {selectedProject.features.map((feature) => (
                      <li key={feature} className="text-text-light text-sm flex items-center">
                        <span className="w-2 h-2 bg-cyber-aqua rounded-full mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <div className="flex justify-between items-center">
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-neon-pink/20 text-neon-pink rounded font-jetbrains text-sm"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex space-x-4">
                    <button 
                      onClick={() => window.open(selectedProject.github, '_blank')}
                      className="flex items-center space-x-2 px-4 py-2 bg-cyber-aqua/20 text-cyber-aqua rounded hover:bg-cyber-aqua/30 transition-colors"
                    >
                      <Github className="w-4 h-4" />
                      <span>Code</span>
                    </button>
                    <button 
                      onClick={() => window.open(selectedProject.live, '_blank')}
                      className="flex items-center space-x-2 px-4 py-2 bg-electric-yellow/20 text-electric-yellow rounded hover:bg-electric-yellow/30 transition-colors"
                    >
                      <ArrowUp className="w-4 h-4 rotate-45" />
                      <span>Live</span>
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

export default Projects;
