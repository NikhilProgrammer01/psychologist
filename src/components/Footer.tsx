import React from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_LINK } from '../utils/constants';

const Footer: React.FC = () => {
  const styles: { [key: string]: React.CSSProperties } = {
    footer: {
      padding: '3rem 0',
      backgroundColor: '#f1f5f9', // slate-100
    },
    container: {
      maxWidth: '1280px',
      margin: '0 auto',
      padding: '0 1.5rem',
      textAlign: 'center',
    },
    h3: {
      fontSize: '1.5rem',
      fontWeight: 'bold',
      color: '#1e293b',
      marginBottom: '1rem',
    },
    p: {
      color: '#475569',
      marginBottom: '1.5rem',
    },
    button: {
      display: 'inline-flex',
      alignItems: 'center',
      gap: '0.75rem',
      backgroundColor: '#10b981', // emerald-500
      color: 'white',
      fontWeight: '600',
      borderRadius: '9999px',
      padding: '0.75rem 1.5rem',
      textDecoration: 'none',
      boxShadow: '0 10px 15px -3px rgba(16, 185, 129, 0.2)',
      transition: 'transform 0.2s',
    },
    divider: {
      marginTop: '2.5rem',
      borderTop: '1px solid #e2e8f0', // slate-200
      paddingTop: '1.5rem',
    },
    copyright: {
      fontSize: '0.875rem',
      color: '#64748b',
    },
  };

  return (
    <footer id="contact" style={styles.footer}>
      <div style={styles.container}>
        <h3 style={styles.h3}>Get in Touch</h3>
        <p style={styles.p}>Have questions? Feel free to reach out directly.</p>
        <div>
          <a href={WHATSAPP_LINK} target="_blank" rel="noopener noreferrer" style={styles.button}>
            <MessageCircle size={20} />
            Contact on WhatsApp
          </a>
        </div>
        <div style={styles.divider}>
          <p style={styles.copyright}>
            &copy; {new Date().getFullYear()} Dr. Evelyn Reed. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;