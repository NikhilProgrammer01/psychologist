import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { Link } from 'react-router-dom';

const AboutSection: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isHovered, setHovered] = useState(false);

  const styles: { [key: string]: React.CSSProperties } = {
    section: { padding: '6rem 0' },
    container: { maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem', display: 'flex', flexDirection: isMobile ? 'column' : 'row', alignItems: 'center', gap: '3rem' },
    imageContainer: { width: isMobile ? '100%' : '40%' },
    image: { width: '100%', height: 'auto', borderRadius: '1rem', boxShadow: '0 20px 25px -5px rgba(0,0,0,0.1)', objectFit: 'cover' },
    content: { width: isMobile ? '100%' : '60%' },
    h2: { fontSize: '2.25rem', fontWeight: 'bold', color: '#0f172a', marginBottom: '1rem' },
    p: { fontSize: '1.125rem', color: '#475569', marginBottom: '1rem', lineHeight: 1.6 },
    list: { listStyleType: 'disc', paddingLeft: '20px', color: '#475569', marginBottom: '1.5rem' },
    button: {
      backgroundColor: '#6366f1', color: 'white', textDecoration: 'none',
      display: 'inline-block', fontWeight: '600', borderRadius: '9999px',
      padding: '0.75rem 1.5rem', border: 'none', cursor: 'pointer', marginTop: '1rem',
      boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.2)', transition: 'all 0.3s ease-in-out',
      transform: isHovered ? 'translateY(-4px)' : 'translateY(0)',
    },
  };

  return (
    <section id="about" style={styles.section}>
      <div style={styles.container}>
        <motion.div style={styles.imageContainer} initial={{ opacity: 0, scale: 0.9 }} whileInView={{ opacity: 1, scale: 1 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7 }}>
          <img src="https://plus.unsplash.com/premium_photo-1664378616928-dc6842677183?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="Dr. Evelyn Reed" style={styles.image} />
        </motion.div>
        <motion.div style={styles.content} initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7 }}>
          <h2 style={styles.h2}>A Compassionate Approach to Mental Wellness</h2>
          <p style={styles.p}>Hello, I'm Dr. Evelyn Reed. My mission is to provide a safe, empathetic, and confidential space for you to explore your feelings and develop the tools for a more fulfilling life. I believe therapy is a collaborative process, built on trust and tailored to your unique journey.</p>
          <ul style={styles.list}>
            <li>Ph.D. in Clinical Psychology</li>
            <li>Licensed & Board Certified Therapist</li>
            <li>10+ Years of Professional Experience</li>
            <li>Specializing in CBT, Mindfulness, and Anxiety Management</li>
          </ul>
          <Link to="/booking" style={styles.button} onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
            Let's Start Your Journey
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default AboutSection;