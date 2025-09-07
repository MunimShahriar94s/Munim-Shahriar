import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import './About.css';

const About = React.memo(() => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" className="about section" ref={ref}>
      {/* Optimized Floating Background Elements */}
      <div className="about-floating-bg">
        {/* Reduced Floating Lines - only 8 instead of 15 */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`about-line-${i}`}
            className="about-floating-line"
            style={{
              top: `${12 + i * 8}%`,
              left: `${10 + (i % 4) * 20}%`,
              width: `${50 + i * 12}px`
            }}
            animate={{
              y: [0, -15, 0],
              x: [0, 6, 0],
              rotate: [0, 1.5, 0]
            }}
            transition={{
              duration: 4 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.3
            }}
          />
        ))}

        {/* Reduced Floating Dots - only 10 instead of 20 */}
        {Array.from({ length: 10 }).map((_, i) => (
          <motion.div
            key={`about-dot-${i}`}
            className="about-floating-dot"
            style={{
              top: `${10 + i * 7}%`,
              left: `${15 + (i % 5) * 16}%`
            }}
            animate={{
              y: [0, -18, 0],
              x: [0, 8, 0],
              scale: [1, 1.2, 1]
            }}
            transition={{
              duration: 5 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2
            }}
          />
        ))}

        {/* Floating Geometric Shapes */}
        <motion.div
          className="about-floating-shape about-shape-circle"
          style={{ top: '20%', left: '18%' }}
          animate={{
            y: [0, -35, 0],
            x: [0, 20, 0],
            rotate: [0, 10, 0]
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />
        
        <motion.div
          className="about-floating-shape about-shape-square"
          style={{ top: '50%', left: '75%' }}
          animate={{
            y: [0, -28, 0],
            x: [0, -12, 0],
            rotate: [0, -8, 0]
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />
        
        <motion.div
          className="about-floating-shape about-shape-triangle"
          style={{ top: '70%', left: '12%' }}
          animate={{
            y: [0, -40, 0],
            x: [0, 25, 0],
            rotate: [0, 15, 0]
          }}
          transition={{
            duration: 7,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        {/* Additional Floating Shapes */}
        <motion.div
          className="about-floating-shape about-shape-circle"
          style={{ top: '30%', left: '78%' }}
          animate={{
            y: [0, -22, 0],
            x: [0, -8, 0],
            rotate: [0, -5, 0]
          }}
          transition={{
            duration: 4.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
        />

        <motion.div
          className="about-floating-shape about-shape-square"
          style={{ top: '80%', left: '65%' }}
          animate={{
            y: [0, -32, 0],
            x: [0, 12, 0],
            rotate: [0, 6, 0]
          }}
          transition={{
            duration: 5.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
        />

        <motion.div
          className="about-floating-shape about-shape-triangle"
          style={{ top: '15%', left: '55%' }}
          animate={{
            y: [0, -30, 0],
            x: [0, -8, 0],
            rotate: [0, -6, 0]
          }}
          transition={{
            duration: 6.5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2.5
          }}
        />

        {/* Floating Crosses */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`about-cross-${i}`}
            className="about-floating-cross"
            style={{
              top: `${18 + i * 10}%`,
              left: `${22 + (i % 4) * 20}%`
            }}
            animate={{
              y: [0, -18, 0],
              x: [0, 8, 0],
              rotate: [0, 3, 0]
            }}
            transition={{
              duration: 4 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.6
            }}
          />
        ))}

        {/* Floating Diamonds */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`about-diamond-${i}`}
            className="about-floating-diamond"
            style={{
              top: `${25 + i * 12}%`,
              left: `${35 + (i % 3) * 25}%`
            }}
            animate={{
              y: [0, -26, 0],
              x: [0, 10, 0],
              rotate: [0, 4, 0]
            }}
            transition={{
              duration: 5 + i * 0.3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.8
            }}
          />
        ))}

        {/* Floating Stars */}
        {Array.from({ length: 5 }).map((_, i) => (
          <motion.div
            key={`about-star-${i}`}
            className="about-floating-star"
            style={{
              top: `${12 + i * 15}%`,
              left: `${45 + (i % 2) * 35}%`
            }}
            animate={{
              y: [0, -24, 0],
              x: [0, -12, 0],
              rotate: [0, -5, 0]
            }}
            transition={{
              duration: 6 + i * 0.4,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.0
            }}
          />
        ))}

        {/* Floating Hexagons */}
        {Array.from({ length: 4 }).map((_, i) => (
          <motion.div
            key={`about-hexagon-${i}`}
            className="about-floating-hexagon"
            style={{
              top: `${28 + i * 18}%`,
              left: `${15 + (i % 2) * 40}%`
            }}
            animate={{
              y: [0, -34, 0],
              x: [0, 16, 0],
              rotate: [0, 8, 0]
            }}
            transition={{
              duration: 7 + i * 0.5,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.2
            }}
          />
        ))}

        {/* Floating Rings */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`about-ring-${i}`}
            className="about-floating-ring"
            style={{
              top: `${35 + i * 20}%`,
              left: `${60 + (i % 2) * 30}%`
            }}
            animate={{
              y: [0, -28, 0],
              x: [0, -14, 0],
              rotate: [0, -7, 0]
            }}
            transition={{
              duration: 8 + i * 0.6,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5
            }}
          />
        ))}
      </div>

      <div className="container">
        <motion.div
          className="about-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="title-medium">About Me</h2>
          <div className="accent-line" />
          <p className="body-large">
            Passionate about learning and building web applications
          </p>
        </motion.div>

        <div className="about-content">
          {/* Image Section with Overlap */}
          <motion.div
            className="about-image-section"
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { 
              opacity: 1, 
              x: 0,
              y: [0, -8, 0],
              rotate: [0, 1, 0]
            } : { opacity: 0, x: -50 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.3, 
              ease: "easeOut",
              y: {
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              },
              rotate: {
                duration: 6,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <div className="image-container">
              <motion.div 
                className="image-placeholder"
                animate={{
                  y: [0, -6, 0],
                  rotate: [0, 1.5, 0]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              >
                <div className="placeholder-content">
                  <span>MS</span>
                </div>
                {/* Blueprint-style border */}
                <div className="blueprint-border" />
              </motion.div>
              
              {/* Floating accent elements */}
              <motion.div
                className="image-accent accent-1"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.6, delay: 0.8 }}
              />
              <motion.div
                className="image-accent accent-2"
                initial={{ opacity: 0, scale: 0 }}
                animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0 }}
                transition={{ duration: 0.6, delay: 1.0 }}
              />
            </div>
          </motion.div>

          {/* Text Section with Overlap */}
          <motion.div
            className="about-text-section"
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { 
              opacity: 1, 
              x: 0,
              y: [0, -4, 0],
              rotate: [0, 0.5, 0]
            } : { opacity: 0, x: 50 }}
            transition={{ 
              duration: 0.8, 
              delay: 0.5, 
              ease: "easeOut",
              y: {
                duration: 5,
                repeat: Infinity,
                ease: "easeInOut"
              },
              rotate: {
                duration: 7,
                repeat: Infinity,
                ease: "easeInOut"
              }
            }}
          >
            <div className="text-content">
              <motion.p
                className="body-medium"
                initial={{ opacity: 0, y: 30 }}
                              animate={isInView ? { 
                opacity: 1, 
                y: [0, -3, 0]
              } : { opacity: 0, y: 30 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.6, 
                  ease: "easeOut",
                  y: {
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                I'm a passionate developer with 3+ years of experience in modern web technologies. I specialize in building clean, functional applications while continuously expanding my skills and staying current with industry best practices.
              </motion.p>
              
              <motion.p
                className="body-medium"
                initial={{ opacity: 0, y: 30 }}
                              animate={isInView ? { 
                opacity: 1, 
                y: [0, -2, 0]
              } : { opacity: 0, y: 30 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.7, 
                  ease: "easeOut",
                  y: {
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                My approach combines <span className="highlight-text">proven expertise</span> with <span className="highlight-text">continuous learning</span>. I'm committed to writing clean, maintainable code and continuously expanding my knowledge through advanced projects and emerging technologies.
              </motion.p>

              {/* Key Skills Highlight */}
              <motion.div
                className="skills-highlight"
                initial={{ opacity: 0, y: 30 }}
                              animate={isInView ? { 
                opacity: 1, 
                y: [0, -5, 0]
              } : { opacity: 0, y: 30 }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.8, 
                  ease: "easeOut",
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }
                }}
              >
                <div className="highlight-item">
                  <span className="highlight-label">Frontend</span>
                  <span className="highlight-value">React, JavaScript, CSS</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-label">Backend</span>
                  <span className="highlight-value">Node.js, Python, APIs</span>
                </div>
                <div className="highlight-item">
                  <span className="highlight-label">Design</span>
                  <span className="highlight-value">UI/UX, Figma, Prototyping</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Statistics Section */}
        <motion.div
          className="about-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { 
            opacity: 1, 
            y: [0, -6, 0]
          } : { opacity: 0, y: 50 }}
          transition={{ 
            duration: 0.8, 
            delay: 0.9, 
            ease: "easeOut",
            y: {
              duration: 7,
              repeat: Infinity,
              ease: "easeInOut"
            }
          }}
        >
          <div className="stats-grid">
            <motion.div
              className="stat-card card-float"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { 
                opacity: 1, 
                scale: 1,
                y: [0, -6, 0],
                rotate: [0, 1, 0]
              } : { opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: 1.0, 
                ease: "easeOut",
                y: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 8,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="stat-number">3+</div>
              <div className="stat-label">Years Experience</div>
              <div className="stat-accent" />
            </motion.div>
            
            <motion.div
              className="stat-card card-float"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { 
                opacity: 1, 
                scale: 1,
                y: [0, -8, 0],
                rotate: [0, -1.5, 0]
              } : { opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: 1.1, 
                ease: "easeOut",
                y: {
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 9,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="stat-number">25+</div>
              <div className="stat-label">Projects Completed</div>
              <div className="stat-accent" />
            </motion.div>
            
            <motion.div
              className="stat-card card-float"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { 
                opacity: 1, 
                scale: 1,
                y: [0, -4, 0],
                rotate: [0, 0.8, 0]
              } : { opacity: 0, scale: 0.8 }}
              transition={{ 
                duration: 0.6, 
                delay: 1.2, 
                ease: "easeOut",
                y: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                },
                rotate: {
                  duration: 10,
                  repeat: Infinity,
                  ease: "easeInOut"
                }
              }}
              whileHover={{ y: -8, scale: 1.03 }}
            >
              <div className="stat-number">100%</div>
              <div className="stat-label">Client Satisfaction</div>
              <div className="stat-accent" />
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
});

export default About;
