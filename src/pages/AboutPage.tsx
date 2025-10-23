import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { aboutMeContent } from '../utils/data';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { CheckCircle } from 'lucide-react';

const AboutPage: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isHovered, setHovered] = useState(false);

  const styles: { [key: string]: React.CSSProperties } = {
    page: { maxWidth: '1024px', margin: '0 auto', padding: '2rem 1.5rem 4rem' },
    // Hero Section
    hero: {
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      alignItems: 'center',
      gap: '3rem',
      padding: '4rem 0',
      borderBottom: '1px solid #e2e8f0',
    },
    heroImage: {
      width: isMobile ? '150px' : '200px',
      height: isMobile ? '150px' : '200px',
      borderRadius: '50%',
      objectFit: 'cover',
      boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)',
    },
    heroContent: {
      flex: 1,
      textAlign: isMobile ? 'center' : 'left',
    },
    heroTitle: {
      fontSize: '1.25rem',
      fontWeight: '600',
      color: '#6366f1',
    },
    heroQuote: {
      fontSize: isMobile ? '1.5rem' : '2rem',
      fontWeight: '500',
      fontStyle: 'italic',
      color: '#334155',
      marginTop: '1rem',
    },
    // Content Section
    contentWrapper: {
      display: 'grid',
      gridTemplateColumns: isMobile ? '1fr' : '2fr 1fr',
      gap: '4rem',
      paddingTop: '4rem',
    },
    mainContent: {
      display: 'flex',
      flexDirection: 'column',
      gap: '2.5rem',
    },
    sidebar: {
      backgroundColor: '#f8fafc',
      padding: '2rem',
      borderRadius: '1rem',
      border: '1px solid #f1f5f9',
    },
    section: {},
    sectionTitle: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1e293b',
      marginBottom: '1rem',
      paddingBottom: '0.5rem',
      borderBottom: '2px solid #6366f1',
      display: 'inline-block',
    },
    p: {
      fontSize: '1.125rem',
      color: '#475569',
      lineHeight: 1.7,
    },
    qualificationsList: {
      listStyle: 'none',
      padding: 0,
      margin: 0,
      display: 'flex',
      flexDirection: 'column',
      gap: '1rem',
    },
    qualificationItem: {
      display: 'flex',
      alignItems: 'center',
      gap: '0.75rem',
      color: '#334155',
    },
    ctaButton: {
      display: 'inline-block',
      backgroundColor: '#10b981',
      color: 'white',
      fontWeight: '600',
      borderRadius: '9999px',
      padding: '0.75rem 2rem',
      textDecoration: 'none',
      marginTop: '1.5rem',
      transition: 'all 0.3s ease',
      transform: isHovered ? 'translateY(-3px)' : 'translateY(0)',
    },
  };

  return (
    <motion.div
      style={styles.page}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
    >
      {/* Hero Section */}
      <div style={styles.hero}>
        <img src="https://images.unsplash.com/photo-1607990283143-e81e7a2c9349?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1141" alt="Dr. Evelyn Reed" style={styles.heroImage} />
        <div style={styles.heroContent}>
          <h1 style={styles.heroTitle}>Dr. Evelyn Reed, Ph.D.</h1>
          <blockquote style={styles.heroQuote}>
            "{aboutMeContent.missionStatement}"
          </blockquote>
        </div>
      </div>

      {/* Main Content & Sidebar */}
      <div style={styles.contentWrapper}>
        <div style={styles.mainContent}>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>My Philosophy</h2>
            <p style={styles.p}>{aboutMeContent.philosophy}</p>
          </div>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>My Approach</h2>
            <p style={styles.p}>{aboutMeContent.approach}</p>
          </div>
          <div style={styles.section}>
            <h2 style={styles.sectionTitle}>A Personal Note</h2>
            <p style={styles.p}>{aboutMeContent.personalNote}</p>
          </div>
        </div>

        <div style={styles.sidebar}>
          <h2 style={styles.sectionTitle}>Qualifications</h2>
          <ul style={styles.qualificationsList}>
            {aboutMeContent.qualifications.map((item, index) => (
              <li key={index} style={styles.qualificationItem}>
                <CheckCircle size={20} color="#10b981" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <Link
            to="/booking"
            style={styles.ctaButton}
            onMouseEnter={() => setHovered(true)}
            onMouseLeave={() => setHovered(false)}
          >
            Book a Session
          </Link>
        </div>
      </div>
    </motion.div>
  );
};

export default AboutPage;