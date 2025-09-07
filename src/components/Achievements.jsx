import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';

import './Achievements.css';

const Achievements = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });



  const stats = [
    { number: "25+", label: "Projects Completed" },
    { number: "3+", label: "Years Experience" },
    { number: "12+", label: "Skills Mastered" },
    { number: "95%", label: "Code Quality" }
  ];

  return (
    <section id="achievements" className="achievements" ref={ref}>
      <div className="achievements-container">
        <motion.div
          className="achievements-header"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <h2 className="achievements-title">Key Metrics</h2>
          <div className="achievements-accent" />
          <p className="achievements-subtitle">
            Numbers that reflect my experience and track record
          </p>
        </motion.div>

        <motion.div
          className="achievements-stats"
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
          transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              className="stat-card"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : { opacity: 0, scale: 0.8 }}
              transition={{ duration: 0.6, delay: 0.3 + index * 0.1, ease: "easeOut" }}
              whileHover={{ y: -5 }}
            >
              <div className="stat-number">{stat.number}</div>
              <div className="stat-label">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>


      </div>
    </section>
  );
};

export default Achievements;

