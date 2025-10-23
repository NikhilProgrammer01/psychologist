import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X } from 'lucide-react';
import { useRazorpay } from '../hooks/useRazorpay';
// Import WHATSAPP_NUMBER to construct the link
import { WHATSAPP_NUMBER } from '../utils/constants';

interface BookingModalProps { 
  isOpen: boolean; 
  onClose: () => void;
  serviceName: string;
  serviceFee: number;
}

const BookingModal: React.FC<BookingModalProps> = ({ isOpen, onClose, serviceName, serviceFee }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const { processPayment } = useRazorpay();

  useEffect(() => {
    if (isOpen) {
      setName('');
      setEmail('');
      setError('');
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email) {
      setError('Please fill in both your name and email.');
      return;
    }
    setError('');

    // --- THIS IS THE UPDATED LOGIC ---
    processPayment({
      amount: serviceFee,
      name: `Session: ${serviceName}`,
      description: '50-minute consultation booking',
      prefill: { name, email },
      onSuccess: (response) => {
        // 1. Construct the detailed WhatsApp message
        const paymentId = response.razorpay_payment_id;
        const message = `Hello Dr. Reed, I have successfully paid for the "${serviceName}" session.\n\nMy Name: ${name}\nPayment ID: ${paymentId}\n\nPlease let me know the available time slots to schedule our session. Thank you!`;
        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
        
        // 2. Close the modal and show a confirmation
        onClose();
        alert('Payment successful! You will now be redirected to WhatsApp to schedule your session.');

        // 3. Open WhatsApp in a new tab
        window.open(whatsappUrl, '_blank');
      }
    });
    // --- END OF UPDATED LOGIC ---
  };
  
  const styles: { [key: string]: React.CSSProperties } = {
     overlay: {
       position: 'fixed', top: 0, right: 0, bottom: 0, left: 0,
       backgroundColor: 'rgba(0, 0, 0, 0.5)',
       zIndex: 50,
       display: 'flex',
       alignItems: 'center',
       justifyContent: 'center',
       padding: '1rem',
     },
     modal: {
       backgroundColor: 'white',
       borderRadius: '1rem',
       boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.1), 0 10px 10px -5px rgba(0, 0, 0, 0.04)',
       width: '100%',
       maxWidth: '28rem',
       padding: '2rem',
     },
     header: {
       display: 'flex',
       justifyContent: 'space-between',
       alignItems: 'center',
       marginBottom: '1.5rem',
     },
     h2: { fontSize: '1.5rem', fontWeight: 'bold', color: '#1e293b' },
     closeButton: { background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' },
     p: { color: '#475569', marginBottom: '1.5rem' },
     form: { display: 'flex', flexDirection: 'column' },
     inputGroup: {
        marginBottom: '1rem',
     },
     label: {
       display: 'block',
       fontSize: '0.875rem',
       fontWeight: '500',
       color: '#334155',
       marginBottom: '0.25rem'
     },
     input: {
       width: '100%',
       padding: '0.5rem 1rem',
       border: '1px solid #cbd5e1',
       borderRadius: '0.5rem',
       boxSizing: 'border-box',
     },
     error: { color: '#ef4444', fontSize: '0.875rem', marginBottom: '1rem' },
     submitButton: {
       width: '100%',
       backgroundColor: '#6366f1',
       color: 'white',
       fontWeight: '600',
       borderRadius: '9999px',
       padding: '0.75rem',
       border: 'none',
       cursor: 'pointer',
       marginTop: '1rem',
     },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} style={styles.overlay} onClick={onClose}>
          <motion.div initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }} style={styles.modal} onClick={(e) => e.stopPropagation()}>
            <div style={styles.header}>
              <h2 style={styles.h2}>{serviceName}</h2>
              <button style={styles.closeButton} onClick={onClose}><X size={24} /></button>
            </div>
            <p style={styles.p}>Fill in your details to confirm your session.</p>
            <form style={styles.form} onSubmit={handleSubmit}>
              <div style={styles.inputGroup}>
                <label htmlFor="name" style={styles.label}>Full Name</label>
                <input type="text" id="name" value={name} onChange={(e) => setName(e.target.value)} style={styles.input} placeholder="Jane Doe" required />
              </div>
              <div style={styles.inputGroup}>
                <label htmlFor="email" style={styles.label}>Email Address</label>
                <input type="email" id="email" value={email} onChange={(e) => setEmail(e.target.value)} style={styles.input} placeholder="you@example.com" required />
              </div>
              {error && <p style={styles.error}>{error}</p>}
              <button type="submit" style={styles.submitButton}>
                Pay ₹{serviceFee} & Confirm
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;