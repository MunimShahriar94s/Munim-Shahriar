import React, { useEffect, useRef, useMemo } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown, ArrowRight } from 'lucide-react';
import './Hero.css';

const Hero = React.memo(() => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const scrollToAbout = () => {
    const aboutSection = document.getElementById('about');
    if (aboutSection) {
      aboutSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="hero smooth-scroll-container" ref={containerRef}>
      {/* Optimized Floating Background Elements */}
      <div className="hero-floating-bg">
        {/* Reduced Floating Lines - only 6 instead of 12 */}
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.div
            key={`line-${i}`}
            className={`floating-line ${i % 3 === 0 ? 'float-sway-1' : i % 3 === 1 ? 'float-sway-2' : 'float-sway-3'}`}
            style={{
              top: `${15 + i * 12}%`,
              left: `${8 + (i % 3) * 30}%`,
              width: `${80 + i * 20}px`
            }}
          />
        ))}

        {/* Reduced Floating Dots - only 8 instead of 16 */}
        {Array.from({ length: 8 }).map((_, i) => (
          <motion.div
            key={`dot-${i}`}
            className={`floating-dot ${i % 4 === 0 ? 'float-drift' : i % 4 === 1 ? 'float-pulse' : i % 4 === 2 ? 'float-bounce' : 'float-wave'}`}
            style={{
              top: `${12 + i * 10}%`,
              left: `${15 + (i % 4) * 20}%`
            }}
          />
        ))}

        {/* Reduced Geometric Shapes - only 4 instead of 6 */}
        <motion.div
          className="floating-shape shape-circle float-sway-1"
          style={{ top: '25%', left: '20%' }}
        />
        
        <motion.div
          className="floating-shape shape-square float-sway-2"
          style={{ top: '65%', left: '75%' }}
        />
        
        <motion.div
          className="floating-shape shape-triangle float-sway-3"
          style={{ top: '75%', left: '15%' }}
        />

        <motion.div
          className="floating-shape shape-circle float-drift"
          style={{ top: '35%', left: '80%' }}
        />

        {/* Reduced Floating Crosses - only 3 instead of 6 */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`cross-${i}`}
            className={`floating-cross ${i % 3 === 0 ? 'float-spiral' : i % 3 === 1 ? 'float-chaos' : 'float-zigzag'}`}
            style={{
              top: `${30 + i * 20}%`,
              left: `${30 + i * 20}%`
            }}
          />
        ))}

        {/* Reduced Floating Diamonds - only 3 instead of 5 */}
        {Array.from({ length: 3 }).map((_, i) => (
          <motion.div
            key={`diamond-${i}`}
            className={`floating-diamond ${i % 2 === 0 ? 'float-bounce' : 'float-wave'}`}
            style={{
              top: `${40 + i * 18}%`,
              left: `${45 + i * 15}%`
            }}
          />
        ))}

        {/* Reduced Floating Stars - only 2 instead of 4 */}
        {Array.from({ length: 2 }).map((_, i) => (
          <motion.div
            key={`star-${i}`}
            className={`floating-star ${i % 2 === 0 ? 'float-spiral' : 'float-chaos'}`}
            style={{
              top: `${55 + i * 25}%`,
              left: `${20 + i * 30}%`
            }}
          />
        ))}

        {/* Reduced Floating Hexagons - only 2 instead of 3 */}
        {Array.from({ length: 2 }).map((_, i) => (
          <motion.div
            key={`hexagon-${i}`}
            className={`floating-hexagon ${i % 2 === 0 ? 'float-zigzag' : 'float-bounce'}`}
            style={{
              top: `${30 + i * 25}%`,
              left: `${60 + i * 20}%`
            }}
          />
        ))}
      </div>

      <div className="hero-container">
        {/* Asymmetrical Content Layout */}
        <div className="hero-content">
          <motion.div
            className="hero-text-section"
            style={{ y, opacity }}
          >
            <motion.div
              className="hero-title-wrapper"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, ease: "easeOut" }}
            >
              <motion.div
                className="hero-greeting"
                initial={{ opacity: 0, y: 20, scale: 0.95 }}
                animate={{ 
                  opacity: 1, 
                  y: 0, 
                  scale: 1
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: 0.2, 
                  ease: "easeOut"
                }}
                whileHover={{
                  scale: 1.05,
                  transition: { 
                    duration: 0.4,
                    ease: "easeInOut"
                  }
                }}
              >
                Hi I am,
              </motion.div>
              <motion.h1 
                className="hero-title"
                animate={{
                  y: [0, -6, 0],
                  x: [0, 2, 0],
                  rotate: [0, 0.4, 0]
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <motion.span 
                  className="title-line"
                  animate={{
                    y: [0, -4, 0],
                    x: [0, 1, 0]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  Munim Shahriar
                </motion.span>
                <motion.span 
                  className="title-line"
                  animate={{
                    y: [0, -2, 0],
                    x: [0, -1, 0]
                  }}
                  transition={{
                    duration: 5,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: 0.5
                  }}
                >
                  
                </motion.span>
              </motion.h1>
              
              {/* Animated Accent Line */}
              <motion.div
                className="hero-accent-line"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1.2, delay: 0.8, ease: "easeOut" }}
              />
            </motion.div>

            <motion.p
              className="hero-subtitle"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.4, ease: "easeOut" }}
            >
              Crafting Clean & Modern Digital Experiences
            </motion.p>

            <motion.div
              className="hero-description"
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 0.6, ease: "easeOut" }}
            >
              <p>Architectural precision meets digital innovation</p>
            </motion.div>
          </motion.div>

          {/* CTA Section - Offset for Asymmetry */}
          <motion.div
            className="hero-cta-section"
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.8, ease: "easeOut" }}
          >
            <motion.button
              className="hero-cta-btn btn-float"
              onClick={scrollToAbout}
              whileHover={{ 
                scale: 1.02,
                boxShadow: "0 8px 32px rgba(0, 212, 255, 0.3)"
              }}
              whileTap={{ scale: 0.98 }}
              animate={{
                y: [0, -4, 0],
                rotate: [0, 1, 0]
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.5
              }}
            >
              <span>Explore My Work</span>
              <ArrowRight size={20} />
              
              {/* Animated Underline */}
              <motion.div
                className="cta-underline"
                initial={{ scaleX: 0 }}
                whileHover={{ scaleX: 1 }}
                transition={{ duration: 0.3 }}
              />
            </motion.button>

            <motion.div
              className="hero-scroll-indicator"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.2, ease: "easeOut" }}
            >
              <span className="scroll-text">Scroll to explore</span>
              <motion.div
                className="scroll-arrow"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <ChevronDown size={16} />
              </motion.div>
            </motion.div>
          </motion.div>
        </div>

        {/* Optimized Space Grid Overlay - Reduced from 12x12 to 6x6 */}
        <div className="hero-grid-overlay">
          {Array.from({ length: 6 }).map((_, i) => (
            <motion.div
              key={i}
              className="grid-cell"
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.02 }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
            />
          ))}
        </div>
      </div>

      {/* Parallax Floating Elements */}
      <div className="hero-parallax-elements">
        <motion.div
          className="parallax-element element-1 float-spiral"
        />
        <motion.div
          className="parallax-element element-2 float-chaos"
        />
        <motion.div
          className="parallax-element element-3 float-zigzag"
        />
      </div>
    </section>
  );
});

export default Hero;
