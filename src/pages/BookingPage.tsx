import React, { useState } from 'react';
import { therapies } from '../utils/data';
import BookingModal from '../components/BookingModal';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { motion } from 'framer-motion';
import { BrainCircuit, Users, HeartHandshake } from 'lucide-react'; // Import icons

type Therapy = typeof therapies[0];

const BookingPage: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 640px)');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedTherapy, setSelectedTherapy] = useState<Therapy | null>(null);
  const [hoveredCardId, setHoveredCardId] = useState<string | null>(null);

  const handleBookClick = (therapy: Therapy) => {
    setSelectedTherapy(therapy);
    setIsModalOpen(true);
  };

  const icons: { [key: string]: React.ReactNode } = {
    cbt: <BrainCircuit size={32} color="#6366f1" />,
    anxiety: <Users size={32} color="#f43f5e" />,
    relationship: <HeartHandshake size={32} color="#10b981" />
  };

  const styles: { [key: string]: (isHovered?: boolean) => React.CSSProperties } = {
    page: () => ({ 
      maxWidth: '1024px', 
      margin: '0 auto', 
      padding: '4rem 1.5rem' 
    }),
    header: () => ({ 
      textAlign: 'center', 
      marginBottom: '4rem' 
    }),
    h1: () => ({ 
      fontSize: '2.5rem', 
      fontWeight: 'bold', 
      color: '#1e293b' 
    }),
    p: () => ({ 
      fontSize: '1.125rem', 
      color: '#475569', 
      marginTop: '1rem', 
      maxWidth: '600px', 
      margin: '1rem auto 0' 
    }),
    grid: () => ({ 
      display: 'flex', 
      flexDirection: 'column', 
      gap: '2rem' 
    }),
    card: (isHovered) => ({
      backgroundColor: 'white',
      padding: '2rem',
      borderRadius: '1.5rem', // Softer radius
      boxShadow: isHovered ? '0 20px 25px -5px rgba(0,0,0,0.1), 0 10px 10px -5px rgba(0,0,0,0.04)' : '0 4px 6px -1px rgba(0,0,0,0.1)',
      display: 'flex',
      flexDirection: isMobile ? 'column' : 'row',
      justifyContent: 'space-between',
      alignItems: isMobile ? 'stretch' : 'center',
      gap: '1.5rem',
      border: '1px solid #f1f5f9', // Subtle border
      transition: 'transform 0.3s ease, box-shadow 0.3s ease',
      transform: isHovered ? 'scale(1.02)' : 'scale(1)',
    }),
    cardContent: () => ({ 
      display: 'flex', 
      alignItems: 'center', 
      gap: '1.5rem', 
      flex: 1 
    }),
    textContent: () => ({}),
    cardTitle: () => ({ 
      fontSize: '1.25rem', 
      fontWeight: '600', 
      color: '#1e293b' 
    }),
    cardDescription: () => ({ 
      color: '#475569', 
      marginTop: '0.5rem' 
    }),
    cardActions: () => ({
      textAlign: isMobile ? 'left' : 'right',
      marginTop: isMobile ? '1.5rem' : '0',
      borderTop: isMobile ? '1px solid #f1f5f9' : 'none',
      paddingTop: isMobile ? '1.5rem' : '0',
    }),
    price: () => ({ 
      fontSize: '1.25rem', 
      fontWeight: 'bold', 
      color: '#1e293b', 
      marginBottom: '1rem' 
    }),
    button: () => ({
      backgroundColor: '#6366f1',
      color: 'white',
      fontWeight: '600',
      borderRadius: '9999px',
      padding: '0.75rem 1.5rem',
      border: 'none',
      cursor: 'pointer',
      transition: 'background-color 0.2s',
    }),
  };

  return (
    <>
      <div style={styles.page()}>
        <div style={styles.header()}>
          <h1 style={styles.h1()}>Schedule Your Session</h1>
          <p style={styles.p()}>Choose a service that best fits your needs. Each session is a step towards clarity and well-being.</p>
        </div>
        <div style={styles.grid()}>
          {therapies.map((therapy) => (
            <motion.div
              key={therapy.id}
              style={styles.card(hoveredCardId === therapy.id)}
              onMouseEnter={() => setHoveredCardId(therapy.id)}
              onMouseLeave={() => setHoveredCardId(null)}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div style={styles.cardContent()}>
                {/* Icon */}
                <div>{icons[therapy.id]}</div>
                {/* Text Content */}
                <div style={styles.textContent()}>
                  <h2 style={styles.cardTitle()}>{therapy.name}</h2>
                  <p style={styles.cardDescription()}>{therapy.shortDescription}</p>
                </div>
              </div>
              <div style={styles.cardActions()}>
                <p style={styles.price()}>₹{therapy.price}</p>
                <button style={styles.button()} onClick={() => handleBookClick(therapy)}>Book Now</button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      {selectedTherapy && (
        <BookingModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          serviceName={selectedTherapy.name}
          serviceFee={selectedTherapy.price}
        />
      )}
    </>
  );
};

export default BookingPage;