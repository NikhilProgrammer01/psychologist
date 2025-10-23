import React, { useState } from 'react';
import { motion } from 'framer-motion';
import BookingModal from './BookingModal';
import { useMediaQuery } from '../hooks/useMediaQuery';

const CtaSection: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const isMobile = useMediaQuery('(max-width: 768px)');

  // Define the default service details for this general CTA
  const generalConsultation = {
    name: 'General Consultation',
    fee: 1500, // Or a default fee you prefer
  };

  const styles: { [key: string]: React.CSSProperties } = {
    section: {
      padding: '6rem 0',
      backgroundColor: 'white',
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
    },
    card: {
      backgroundColor: '#6366f1',
      borderRadius: '1rem',
      padding: isMobile ? '2rem' : '3rem',
      textAlign: 'center',
      boxShadow: '0 25px 50px -12px rgba(99, 102, 241, 0.3)',
    },
    h2: {
      fontSize: isMobile ? '1.875rem' : '2.25rem',
      fontWeight: 'bold',
      color: 'white',
      marginBottom: '1rem',
    },
    p: {
      fontSize: '1.125rem',
      color: '#e0e7ff', // indigo-100
      marginBottom: '2rem',
      maxWidth: '42rem',
      margin: '0 auto 2rem',
    },
    button: {
      backgroundColor: 'white',
      color: '#6366f1',
      fontWeight: 'bold',
      borderRadius: '9999px',
      padding: '1rem 2rem',
      fontSize: '1.125rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'transform 0.2s',
    },
  };

  return (
    <>
      <section id="booking" style={styles.section}>
        <div style={styles.container}>
          <motion.div style={styles.card} initial={{ opacity: 0, y: 50 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.5 }} transition={{ duration: 0.7 }}>
            <h2 style={styles.h2}>Ready to Take the First Step?</h2>
            <p style={styles.p}>Your mental well-being is a priority. Book a confidential session today and begin your journey toward a more balanced life.</p>
            <button style={styles.button} onClick={() => setIsModalOpen(true)}>
              Book My Session Now
            </button>
          </motion.div>
        </div>
      </section>
      
      {/* 
        Pass the required props to the BookingModal.
        We check if the modal should be open before rendering.
      */}
      {isModalOpen && (
        <BookingModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)}
          serviceName={generalConsultation.name}
          serviceFee={generalConsultation.fee}
        />
      )}
    </>
  );
};

export default CtaSection;