
import React from 'react';
import { motion } from 'framer-motion';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Frontend Development',
      color: 'cyber-aqua',
      skills: [
        { name: 'React.js', level: 90 },
        { name: 'JavaScript', level: 85 },
        { name: 'HTML/CSS', level: 90 },
        { name: 'Tailwind CSS', level: 85 },
        { name: 'Responsive Design', level: 90 },
      ]
    },
    {
      title: 'Backend Development',
      color: 'neon-pink',
      skills: [
        { name: 'Python', level: 85 },
        { name: 'Flask', level: 80 },
        { name: 'RESTful APIs', level: 85 },
        { name: 'Authentication', level: 80 },
        { name: 'API Integration', level: 85 },
      ]
    },
    {
      title: 'Database & Tools',
      color: 'electric-yellow',
      skills: [
        { name: 'MariaDB', level: 80 },
        { name: 'SQL', level: 85 },
        { name: 'SQLAlchemy', level: 75 },
        { name: 'Database Design', level: 80 },
        { name: 'Git/GitHub', level: 90 },
      ]
    },
    {
      title: 'Technical Skills',
      color: 'cyber-aqua',
      skills: [
        { name: 'System Setup', level: 85 },
        { name: 'Network Configuration', level: 80 },
        { name: 'Hardware Repair', level: 85 },
        { name: 'Software Installation', level: 90 },
        { name: 'IT Support', level: 85 },
      ]
    },
  ];

  const techStack = [
    'React', 'Flask', 'Python', 'JavaScript', 'HTML/CSS', 
    'MariaDB', 'Git', 'GitHub', 'SQLAlchemy', 'RESTful APIs'
  ];

  const certifications = [
    'IBM Data Science',
    'Google IT Support',
    'IBM Full Stack Software Developer',
    'Computer Maintenance and Repairing (VETA)',
    'National Service (JKT)'
  ];

  return (
    <section id="skills" className="py-16 lg:py-20 px-4 lg:px-6 bg-gradient-to-br from-space-blue to-slate-900">
      <div className="container mx-auto max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="text-center mb-12 lg:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-6xl font-orbitron font-bold text-neon-pink neon-text mb-4">
            Skills Dashboard
          </h2>
          <p className="text-lg lg:text-xl text-text-light max-w-2xl mx-auto">
            A comprehensive overview of my technical expertise and capabilities
          </p>
        </motion.div>

        {/* Tech Stack Radar */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          className="mb-12 lg:mb-16"
        >
          <h3 className="text-xl lg:text-2xl font-orbitron text-cyber-aqua text-center mb-6 lg:mb-8">
            Tech Stack Universe
          </h3>
          <div className="flex flex-wrap justify-center gap-3 lg:gap-4">
            {techStack.map((tech, index) => (
              <motion.div
                key={tech}
                className="glass-panel px-4 lg:px-6 py-2 lg:py-3 rounded-full cyber-border"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ 
                  scale: 1.1, 
                  boxShadow: '0 0 20px rgba(0, 255, 240, 0.5)' 
                }}
              >
                <span className="font-jetbrains text-cyber-aqua text-sm lg:text-base">{tech}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mb-12">
          {skillCategories.map((category, categoryIndex) => (
            <motion.div
              key={category.title}
              className="glass-panel p-4 lg:p-6 rounded-lg"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: categoryIndex * 0.2 }}
            >
              <h3 className={`text-lg lg:text-xl font-orbitron font-bold text-${category.color} mb-4 lg:mb-6`}>
                {category.title}
              </h3>
              <div className="space-y-3 lg:space-y-4">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skill.name}>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-text-light font-medium text-sm lg:text-base">{skill.name}</span>
                      <span className={`text-${category.color} font-jetbrains text-xs lg:text-sm`}>
                        {skill.level}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <motion.div
                        className={`h-2 rounded-full bg-gradient-to-r from-${category.color} to-${category.color}/50`}
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.level}%` }}
                        transition={{ duration: 1, delay: skillIndex * 0.1 }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications & Languages */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-panel p-4 lg:p-6 rounded-lg"
          >
            <h3 className="text-lg lg:text-xl font-orbitron text-electric-yellow mb-4">
              Certifications
            </h3>
            <div className="space-y-2">
              {certifications.map((cert, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-electric-yellow rounded-full"></div>
                  <span className="text-text-light text-sm lg:text-base">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="glass-panel p-4 lg:p-6 rounded-lg"
          >
            <h3 className="text-lg lg:text-xl font-orbitron text-neon-pink mb-4">
              Languages & Location
            </h3>
            <div className="space-y-3">
              <div>
                <h4 className="text-cyber-aqua font-semibold mb-2">Languages</h4>
                <div className="flex flex-wrap gap-2">
                  <span className="px-3 py-1 bg-cyber-aqua/20 text-cyber-aqua rounded-full text-sm">English</span>
                  <span className="px-3 py-1 bg-cyber-aqua/20 text-cyber-aqua rounded-full text-sm">Swahili</span>
                </div>
              </div>
              <div>
                <h4 className="text-neon-pink font-semibold mb-2">Location</h4>
                <p className="text-text-light text-sm">18 kati St., Mbeya, Tanzania</p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
