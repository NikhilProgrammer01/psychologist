import React from 'react';
import { motion } from 'framer-motion';
import { testimonials } from '../utils/data';
import { useMediaQuery } from '../hooks/useMediaQuery';

const TestimonialsSection: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  
  const styles: { [key: string]: React.CSSProperties } = {
    section: { padding: '6rem 0', backgroundColor: '#f1f5f9' },
    container: { maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' },
    headerText: { textAlign: 'center', marginBottom: '4rem' },
    h2: { fontSize: '2.25rem', fontWeight: 'bold', color: '#0f172a' },
    grid: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '2rem' },
    card: { backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)' },
    quote: { fontStyle: 'italic', color: '#334155', marginBottom: '1rem' },
    author: { fontWeight: '600', color: '#1e293b', textAlign: 'right' },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.headerText}>
          <h2 style={styles.h2}>Words From My Clients</h2>
        </div>
        <div style={styles.grid}>
          {testimonials.map((testimonial, index) => (
            <motion.div 
              key={index} 
              style={styles.card}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <p style={styles.quote}>"{testimonial.quote}"</p>
              <p style={styles.author}>- {testimonial.author}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;