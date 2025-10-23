import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { therapies } from '../utils/data'; // Import the type

type Therapy = typeof therapies[0];

interface ServiceDetailModalProps {
  isOpen: boolean;
  onClose: () => void;
  service: Therapy | null;
}

const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ isOpen, onClose, service }) => {
  if (!service) return null;

  const styles: { [key: string]: React.CSSProperties } = {
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0,0,0,0.5)', zIndex: 60, display: 'flex', alignItems: 'center', justifyContent: 'center' },
    modal: { backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', width: '90%', maxWidth: '600px' },
    header: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e2e8f0', paddingBottom: '1rem', marginBottom: '1rem' },
    h2: { fontSize: '1.5rem', fontWeight: 'bold' },
    closeButton: { background: 'none', border: 'none', cursor: 'pointer' },
    content: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    sectionTitle: { fontSize: '1.125rem', fontWeight: '600', color: '#334155', borderBottom: '1px solid #f1f5f9', paddingBottom: '0.5rem' },
    p: { color: '#475569', lineHeight: 1.6 },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div style={styles.overlay} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
          <motion.div style={styles.modal} initial={{ scale: 0.9 }} animate={{ scale: 1 }} exit={{ scale: 0.9 }} onClick={e => e.stopPropagation()}>
            <div style={styles.header}>
              <h2 style={styles.h2}>{service.name}</h2>
              <button style={styles.closeButton} onClick={onClose}><X /></button>
            </div>
            <div style={styles.content}>
              <div>
                <h3 style={styles.sectionTitle}>About this Therapy</h3>
                <p style={styles.p}>{service.fullDescription}</p>
              </div>
              <div>
                <h3 style={styles.sectionTitle}>Who is it for?</h3>
                <p style={styles.p}>{service.whoIsItFor}</p>
              </div>
              <div>
                <h3 style={styles.sectionTitle}>What to expect in a session</h3>
                <p style={styles.p}>{service.whatToExpect}</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ServiceDetailModal;