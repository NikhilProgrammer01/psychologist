import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useMediaQuery } from '../hooks/useMediaQuery';

const HeroSection: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isPrimaryHovered, setPrimaryHovered] = useState(false);
  const [isSecondaryHovered, setSecondaryHovered] = useState(false);

  const styles: { [key: string]: React.CSSProperties } = {
    section: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '6rem 1.5rem',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: 'center',
      gap: '3rem',
    },
    content: {
      width: isMobile ? '100%' : '50%',
      textAlign: isMobile ? 'center' : 'left',
    },
    h1: {
      fontSize: isMobile ? '2.25rem' : '3.75rem',
      fontWeight: 'bold',
      lineHeight: 1.2,
      marginBottom: '1rem',
      color: '#0f172a', // slate-900
    },
    highlight: {
      color: '#6366f1', // indigo-500
    },
    p: {
      fontSize: '1.125rem',
      color: '#475569', // slate-600
      marginBottom: '2rem',
    },
    buttonContainer: {
      display: 'flex',
      gap: '1rem',
      justifyContent: isMobile ? 'center' : 'flex-start',
    },
    buttonPrimary: {
      backgroundColor: '#6366f1', // indigo-500
      color: 'white',
      fontWeight: '600',
      borderRadius: '9999px',
      padding: '0.75rem 1.5rem',
      boxShadow: '0 10px 15px -3px rgba(99, 102, 241, 0.2), 0 4px 6px -2px rgba(99, 102, 241, 0.1)',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease-in-out',
      transform: isPrimaryHovered ? 'translateY(-4px)' : 'translateY(0)',
    },
    buttonSecondary: {
      backgroundColor: 'white',
      color: '#6366f1', // indigo-500
      fontWeight: '600',
      borderRadius: '9999px',
      padding: '0.75rem 1.5rem',
      boxShadow: '0 10px 15px -3px rgba(203, 213, 225, 0.2), 0 4px 6px -2px rgba(203, 213, 225, 0.1)',
      border: 'none',
      cursor: 'pointer',
      transition: 'all 0.3s ease-in-out',
      transform: isSecondaryHovered ? 'translateY(-4px)' : 'translateY(0)',
    },
    imageContainer: {
      width: isMobile ? '100%' : '50%',
      display: 'flex',
      justifyContent: 'center',
    },
    imageWrapper: {
      position: 'relative',
      maxWidth: '24rem',
      width: '100%',
    },
    gradientBlob: {
      position: 'absolute',
      top: 0, right: 0, bottom: 0, left: 0,
      background: 'linear-gradient(to bottom right, #c7d2fe, #fbcfe8)', // from-indigo-200 to-rose-200
      borderRadius: '50%',
      filter: 'blur(48px)',
      opacity: 0.6,
    },
    image: {
      position: 'relative',
      width: '100%',
      height: 'auto',
      borderRadius: '50%',
      boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.25)',
      objectFit: 'cover',
    },
  };

  return (
    <section style={styles.section} id="home">
      <motion.div style={styles.content} initial={{ opacity: 0, x: -50 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8 }}>
        <h1 style={styles.h1}>Find Your Path to <span style={styles.highlight}>Mental Wellness</span></h1>
        <p style={styles.p}>Compassionate and evidence-based therapy to help you navigate life's challenges. Your journey to healing starts here.</p>
        <div style={styles.buttonContainer}>
          <button
            style={styles.buttonPrimary}
            onMouseEnter={() => setPrimaryHovered(true)}
            onMouseLeave={() => setPrimaryHovered(false)}
          >
            Schedule a Consultation
          </button>
          <button
            style={styles.buttonSecondary}
            onMouseEnter={() => setSecondaryHovered(true)}
            onMouseLeave={() => setSecondaryHovered(false)}
          >
            Learn More
          </button>
        </div>
      </motion.div>
      <motion.div style={styles.imageContainer} initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8, delay: 0.2 }}>
        <div style={styles.imageWrapper}>
          <div style={styles.gradientBlob}></div>
          <img src="https://plus.unsplash.com/premium_photo-1661580574627-9211124e5c3f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=687" alt="Dr. Evelyn Reed" style={styles.image} />
        </div>
      </motion.div>
    </section>
  );
};

export default HeroSection;