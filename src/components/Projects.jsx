import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { ExternalLink, Github, X, ArrowLeft, ArrowRight } from 'lucide-react';
import './Projects.css';

const Projects = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedProject, setSelectedProject] = useState(null);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }

    // Cleanup function to restore scroll when component unmounts
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [selectedProject]);



  const projects = [
    {
      id: 1,
      title: "Stellar Shop",
      category: "Full Stack",
      description: "A comprehensive e-commerce platform with user authentication, product management, shopping cart, and admin dashboard.",
      image: "/images/Stellar-Shop.png",
      technologies: ["React", "Node.js", "Express.js", "PostgreSQL", "JWT", "bcrypt", "Multer"],
      liveUrl: "#",
      githubUrl: "https://github.com/MunimShahriar94s/Stellar-Shop",
      features: [
        "User authentication & authorization",
        "Product catalog with search & filtering",
        "Shopping cart with guest/user support",
        "Secure payment processing",
        "Admin dashboard for product management",
        "Email verification & notifications",
        "Responsive design",
        "JWT-based security"
      ]
    },
    {
      id: 2,
      title: "Golf Club",
      category: "Frontend",
      description: "A modern golf club website featuring Toptracer Range technology, adventure golf courses, and cafe services. Built with responsive design and smooth animations.",
      image: "/images/Golf-Club.png",
      technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      liveUrl: "https://golf-club-theta.vercel.app/",
      githubUrl: "https://github.com/MunimShahriar94s/Golf-Club",
      features: [
        "46-bay floodlit driving range",
        "Toptracer Range technology integration",
        "Two 18-hole dinosaur themed golf courses",
        "Cafe and American Golf Store",
        "Responsive mobile-first design",
        "Modern UI/UX with smooth animations",
        "Event booking system",
        "Food & drink menu integration"
      ]
    },
    {
      id: 3,
      title: "Sundown Studio",
      category: "Frontend",
      description: "A creative studio website showcasing design services and portfolio work. Features modern animations, responsive design, and interactive elements.",
      image: "/images/Sundown-Studio.png",
      technologies: ["React", "CSS3", "JavaScript", "Responsive Design"],
      liveUrl: "https://sundownstudio-gamma.vercel.app/",
      githubUrl: "https://github.com/MunimShahriar94s/Sundown-Studio",
      features: [
        "Modern creative studio design",
        "Portfolio showcase gallery",
        "Service offerings display",
        "Contact form integration",
        "Smooth scroll animations",
        "Responsive design",
        "Interactive UI elements",
        "Professional branding"
      ]
    }
  ];

  const openProject = (project) => {
    setSelectedProject(project);
    document.body.style.overflow = 'hidden';
  };

  const closeProject = () => {
    setSelectedProject(null);
    document.body.style.overflow = 'unset';
  };

  return (
    <section id="projects" className="projects" ref={ref}>
      <div className="projects-container">
        <motion.div
          className="projects-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="projects-title">Featured Projects</h2>
          <div className="projects-accent" />
          <p className="projects-subtitle">
            A selection of my recent work showcasing different technologies and design approaches
          </p>
        </motion.div>

        <motion.div
          className="projects-grid"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {projects.map((project, index) => (
            <motion.div
              key={project.id}
              className="project-card"
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -5 }}
              onClick={() => openProject(project)}
            >
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-info">
                    <span className="project-category">{project.category}</span>
                    <h3 className="project-title">{project.title}</h3>
                    <p className="project-description">{project.description}</p>
                    <div className="project-tech">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span key={tech} className="tech-tag">{tech}</span>
                      ))}
                      {project.technologies.length > 3 && (
                        <span className="tech-tag">+{project.technologies.length - 3}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="project-modal-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeProject}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
          >
            <motion.div
              className="project-modal"
              initial={{ opacity: 0, scale: 0.9, y: 50 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 50 }}
              onClick={(e) => e.stopPropagation()}
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
            >
              <button className="modal-close" onClick={closeProject}>
                <X size={24} />
              </button>
              
              <div className="modal-content">
                <div className="modal-image">
                  <img src={selectedProject.image} alt={selectedProject.title} />
                </div>
                
                <div className="modal-info" onWheel={(e) => e.stopPropagation()}>
                  <div className="modal-header">
                    <span className="modal-category">{selectedProject.category}</span>
                    <h2 className="modal-title">{selectedProject.title}</h2>
                  </div>
                  
                  <p className="modal-description">{selectedProject.description}</p>
                  
                  <div className="modal-features">
                    <h4>Key Features</h4>
                    <ul>
                      {selectedProject.features.map((feature, index) => (
                        <li key={index}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="modal-tech">
                    <h4>Technologies Used</h4>
                    <div className="tech-list">
                      {selectedProject.technologies.map((tech) => (
                        <span key={tech} className="tech-item">{tech}</span>
                      ))}
                    </div>
                  </div>
                  
                  <div className={`modal-links ${selectedProject.liveUrl === "#" ? "single-link" : ""}`}>
                    {selectedProject.liveUrl !== "#" && (
                      <a href={selectedProject.liveUrl} className="modal-link live" target="_blank" rel="noopener noreferrer">
                        <ExternalLink size={16} />
                        View Live
                      </a>
                    )}
                    <a href={selectedProject.githubUrl} className="modal-link github" target="_blank" rel="noopener noreferrer">
                      <Github size={16} />
                      View Code
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Projects;

