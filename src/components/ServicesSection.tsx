import React, { useState } from 'react';
import { motion, type Variants } from 'framer-motion';
import { BrainCircuit, Users, HeartHandshake } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';
import { therapies } from '../utils/data';
import ServiceDetailModal from './ServiceDetailModal'; // Import the modal

type Therapy = typeof therapies[0];

const cardVariants: Variants = {
  offscreen: { y: 50, opacity: 0 },
  onscreen: { y: 0, opacity: 1, transition: { type: "spring", bounce: 0.4, duration: 0.8 } },
};

const ServicesSection: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const [isDetailModalOpen, setDetailModalOpen] = useState(false);
  const [selectedService, setSelectedService] = useState<Therapy | null>(null);

  const openModal = (service: Therapy) => {
    setSelectedService(service);
    setDetailModalOpen(true);
  };

  const closeModal = () => {
    setDetailModalOpen(false);
    setSelectedService(null);
  };
  
  const styles: { [key: string]: React.CSSProperties } = {
    section: { padding: '6rem 0', backgroundColor: 'white' },
    container: { maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' },
    headerText: { textAlign: 'center', marginBottom: '3rem' },
    h2: { fontSize: isMobile ? '1.875rem' : '2.25rem', fontWeight: 'bold', color: '#0f172a' },
    p: { fontSize: '1.125rem', color: '#475569', marginTop: '1rem', maxWidth: '42rem', margin: '1rem auto 0' },
    grid: { display: 'grid', gridTemplateColumns: isMobile ? '1fr' : 'repeat(3, 1fr)', gap: '2rem' },
    card: { backgroundColor: '#f8fafc', padding: '2rem', borderRadius: '1rem', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)', cursor: 'pointer', transition: 'box-shadow 0.3s' },
    cardTitle: { fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b', marginTop: '1rem', marginBottom: '0.5rem' },
    cardDescription: { color: '#475569' },
  };

  const icons: { [key: string]: React.ReactNode } = {
    cbt: <BrainCircuit size={40} color="#6366f1" />,
    anxiety: <Users size={40} color="#f43f5e" />,
    relationship: <HeartHandshake size={40} color="#10b981" />
  };
  
  return (
    <>
      <section id="services" style={styles.section}>
        <div style={styles.container}>
          <div style={styles.headerText}>
            <h2 style={styles.h2}>My Areas of Expertise</h2>
            <p style={styles.p}>I offer specialized care tailored to your unique needs and goals. Click a service to learn more.</p>
          </div>
          <div style={styles.grid}>
            {therapies.map((service, index) => (
              <motion.div 
                key={index} 
                style={styles.card} 
                initial="offscreen" 
                whileInView="onscreen" 
                viewport={{ once: true, amount: 0.5 }} 
                variants={cardVariants}
                onClick={() => openModal(service)}
              >
                <div>{icons[service.id]}</div>
                <h3 style={styles.cardTitle}>{service.name}</h3>
                <p style={styles.cardDescription}>{service.shortDescription}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <ServiceDetailModal isOpen={isDetailModalOpen} onClose={closeModal} service={selectedService} />
    </>
  );
};

export default ServicesSection;