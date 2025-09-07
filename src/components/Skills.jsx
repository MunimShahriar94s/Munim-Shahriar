import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  Code, 
  Palette, 
  Database, 
  Globe, 
  Zap, 
  Smartphone, 
  Cloud, 
  Shield,
  TrendingUp,
  Star,
  Award,
  Target
} from 'lucide-react';
import './Skills.css';

const Skills = React.memo(() => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [activeCategory, setActiveCategory] = useState('frontend');

  const skillCategories = [
    {
      id: 'frontend',
      title: 'Frontend Development',
      icon: <Code size={24} />,
      description: 'Modern web technologies and frameworks',
      color: '#61dafb',
      skills: [
        { name: 'React', level: 85, color: '#61dafb', years: '3+', projects: 15 },
        { name: 'CSS/SCSS', level: 88, color: '#1572b6', years: '3+', projects: 20 },
        { name: 'JavaScript', level: 85, color: '#f7df1e', years: '3+', projects: 18 },
        { name: 'HTML5', level: 90, color: '#e34f26', years: '3+', projects: 25 }
      ]
    },
    {
      id: 'backend',
      title: 'Backend Development',
      icon: <Database size={24} />,
      description: 'Server-side technologies and databases',
      color: '#339933',
      skills: [
        { name: 'Node.js', level: 75, color: '#339933', years: '2+', projects: 12 },
        { name: 'Python', level: 70, color: '#3776ab', years: '2+', projects: 8 },
        { name: 'PostgreSQL', level: 68, color: '#336791', years: '2+', projects: 10 },
        { name: 'Express.js', level: 72, color: '#000000', years: '2+', projects: 12 }
      ]
    },
    {
      id: 'design',
      title: 'Design & UX',
      icon: <Palette size={24} />,
      description: 'User experience and visual design',
      color: '#8b5cf6',
      skills: [
        { name: 'Figma', level: 80, color: '#f24e1e', years: '2+', projects: 15 },
        { name: 'UI/UX Design', level: 75, color: '#00d4ff', years: '2+', projects: 12 },
        { name: 'Prototyping', level: 70, color: '#ff6b35', years: '2+', projects: 8 },
        { name: 'Design Systems', level: 65, color: '#6366f1', years: '1+', projects: 5 }
      ]
    },
    {
      id: 'web',
      title: 'Web Technologies',
      icon: <Globe size={24} />,
      description: 'Modern web standards and tools',
      color: '#00d4ff',
      skills: [
        { name: 'HTML5', level: 90, color: '#e34f26', years: '3+', projects: 25 },
        { name: 'JavaScript', level: 85, color: '#f7df1e', years: '3+', projects: 18 },
        { name: 'Web APIs', level: 75, color: '#00d4ff', years: '2+', projects: 12 },
        { name: 'PWA', level: 60, color: '#5a0fc8', years: '1+', projects: 6 },
        { name: 'SEO', level: 70, color: '#4285f4', years: '2+', projects: 10, centered: true }
      ]
    },
    {
      id: 'tools',
      title: 'Development Tools',
      icon: <Zap size={24} />,
      description: 'Essential development and deployment tools',
      color: '#34c759',
      skills: [
        { name: 'Git', level: 85, color: '#f05032', years: '3+', projects: 25 },
        { name: 'CI/CD', level: 65, color: '#00d4ff', years: '1+', projects: 3 },
        { name: 'Vite', level: 80, color: '#646cff', years: '2+', projects: 12 },
        { name: 'Webpack', level: 70, color: '#8dd6f9', years: '2+', projects: 8 },
        { name: 'Performance', level: 75, color: '#34c759', years: '2+', projects: 10, centered: true }
      ]
    }
  ];

  const expertiseAreas = [
    {
      icon: <Target size={20} />,
      title: 'Problem Solving',
      description: 'Analytical thinking and creative solutions'
    },
    {
      icon: <TrendingUp size={20} />,
      title: 'Performance Optimization',
      description: 'Fast, scalable, and efficient applications'
    },
    {
      icon: <Shield size={20} />,
      title: 'Security Best Practices',
      description: 'Secure coding and data protection'
    },
    {
      icon: <Award size={20} />,
      title: 'Code Quality',
      description: 'Clean, maintainable, and documented code'
    }
  ];

  return (
    <section id="skills" className="skills section" ref={ref}>
      {/* Simplified Background Elements */}
      <div className="skills-floating-bg">
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={`skills-line-${i}`}
            className="skills-floating-line"
            style={{
              top: `${15 + i * 20}%`,
              left: `${10 + (i % 2) * 40}%`,
              width: `${80 + i * 20}px`
            }}
            animate={{
              y: [0, -10, 0],
              opacity: [0.1, 0.3, 0.1]
            }}
            transition={{
              duration: 8 + i * 1,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.5
            }}
          />
        ))}

        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`skills-dot-${i}`}
            className="skills-floating-dot"
            style={{
              top: `${20 + i * 12}%`,
              left: `${15 + (i % 3) * 25}%`
            }}
            animate={{
              y: [0, -12, 0],
              scale: [1, 1.3, 1]
            }}
            transition={{
              duration: 6 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className="skills-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="title-medium">Skills & Expertise</h2>
          <div className="accent-line" />
          <p className="body-large">
            Comprehensive technical skills across modern development stack
          </p>
        </motion.div>

        {/* Category Navigation */}
        <motion.div
          className="skills-navigation"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
        >
          {skillCategories.map((category, index) => (
            <motion.button
              key={category.id}
              className={`nav-button ${activeCategory === category.id ? 'active' : ''}`}
              onClick={() => setActiveCategory(category.id)}
              onTouchStart={() => setActiveCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              initial={{ opacity: 0, x: -20 }}
              animate={isInView ? { opacity: 1, x: 0 } : { opacity: 0, x: -20 }}
              transition={{ 
                duration: 0.4, 
                delay: 0.3 + index * 0.05, 
                ease: "easeOut" 
              }}
            >
              <div className="nav-icon" style={{ color: category.color }}>
                {category.icon}
              </div>
              <span className="nav-title">{category.title}</span>
            </motion.button>
          ))}
        </motion.div>

        {/* Active Category Content */}
        <AnimatePresence mode="wait">
          {skillCategories.map((category) => (
            activeCategory === category.id && (
              <motion.div
                key={category.id}
                className="skills-content"
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -30 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                <div className="category-header">
                  <div className="category-icon" style={{ backgroundColor: category.color }}>
                    {category.icon}
                  </div>
                  <div className="category-info">
                    <h3 className="category-title">{category.title}</h3>
                    <p className="category-description">{category.description}</p>
                  </div>
                </div>

                <div className="skills-grid">
                  {category.skills.map((skill, skillIndex) => (
                    <motion.div
                      key={skill.name}
                      className={`skill-card ${skill.centered ? 'skill-card-centered' : ''}`}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ 
                        duration: 0.4, 
                        delay: skillIndex * 0.05, 
                        ease: "easeOut" 
                      }}
                      whileHover={{ 
                        y: -5, 
                        scale: 1.02,
                        boxShadow: `0 10px 25px ${skill.color}20`
                      }}
                    >
                      <div className="skill-header">
                        <div className="skill-name">{skill.name}</div>
                        <div className="skill-level" style={{ color: skill.color }}>
                          {skill.level}%
                        </div>
                      </div>
                      
                      <div className="skill-progress">
                        <motion.div
                          className="skill-progress-bar"
                          initial={{ width: 0 }}
                          animate={{ width: `${skill.level}%` }}
                          transition={{ 
                            duration: 1, 
                            delay: 0.5 + skillIndex * 0.1, 
                            ease: "easeOut" 
                          }}
                          style={{ backgroundColor: skill.color }}
                        />
                      </div>

                      <div className="skill-meta">
                        <div className="skill-years">
                          <Star size={14} />
                          <span>{skill.years} years</span>
                        </div>
                        <div className="skill-projects">
                          <Target size={14} />
                          <span>{skill.projects} projects</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )
          ))}
        </AnimatePresence>

        {/* Expertise Areas */}
        <motion.div
          className="expertise-section"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 0.6, ease: "easeOut" }}
        >
          <h3 className="expertise-title">Core Expertise</h3>
          <div className="expertise-grid">
            {expertiseAreas.map((area, index) => (
              <motion.div
                key={area.title}
                className="expertise-card"
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                transition={{ 
                  duration: 0.5, 
                  delay: 0.8 + index * 0.1, 
                  ease: "easeOut" 
                }}
                whileHover={{ 
                  y: -3, 
                  scale: 1.02,
                  boxShadow: "0 8px 20px rgba(0, 212, 255, 0.15)"
                }}
              >
                <div className="expertise-icon">
                  {area.icon}
                </div>
                <h4 className="expertise-card-title">{area.title}</h4>
                <p className="expertise-card-description">{area.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Skills Summary */}
        <motion.div
          className="skills-summary"
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ duration: 0.8, delay: 1.0, ease: "easeOut" }}
        >
          <div className="summary-content">
            <h3 className="summary-title">Continuous Learning</h3>
            <p className="summary-text">
              I stay current with emerging technologies and best practices, ensuring 
              every project leverages the most effective tools and methodologies.
            </p>
            <div className="summary-stats">
              <div className="stat">
                <span className="stat-number">3+</span>
                <span className="stat-label">Years Experience</span>
              </div>
              <div className="stat">
                <span className="stat-number">12+</span>
                <span className="stat-label">Technologies</span>
              </div>
              <div className="stat">
                <span className="stat-number">25+</span>
                <span className="stat-label">Projects</span>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default Skills;
