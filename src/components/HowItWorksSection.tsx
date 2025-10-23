import React from 'react';
import { motion } from 'framer-motion';
import { howItWorksSteps } from '../utils/data';
import { useMediaQuery } from '../hooks/useMediaQuery';

const HowItWorksSection: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');

  const styles: { [key: string]: React.CSSProperties } = {
    section: { backgroundColor: 'white', padding: '6rem 0' },
    container: { maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' },
    headerText: { textAlign: 'center', marginBottom: '4rem' },
    h2: { fontSize: '2.25rem', fontWeight: 'bold', color: '#0f172a' },
    grid: { display: 'flex', flexDirection: isMobile ? 'column' : 'row', justifyContent: 'space-between', gap: '2rem' },
    stepCard: { flex: 1, textAlign: 'center', padding: '1rem' },
    stepNumber: { fontSize: '3rem', fontWeight: 'bold', color: '#c7d2fe' },
    stepTitle: { fontSize: '1.25rem', fontWeight: '600', color: '#1e293b', marginTop: '1rem', marginBottom: '0.5rem' },
    stepDescription: { color: '#475569' },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.headerText}>
          <h2 style={styles.h2}>How It Works</h2>
        </div>
        <div style={styles.grid}>
          {howItWorksSteps.map((step, index) => (
            <motion.div 
              key={step.number} 
              style={styles.stepCard}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              viewport={{ once: true }}
            >
              <div style={styles.stepNumber}>{`0${step.number}`}</div>
              <h3 style={styles.stepTitle}>{step.title}</h3>
              <p style={styles.stepDescription}>{step.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorksSection;