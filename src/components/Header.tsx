import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Stethoscope, Menu, X } from 'lucide-react';
import { useMediaQuery } from '../hooks/useMediaQuery';

const Header: React.FC = () => {
  const isMobile = useMediaQuery('(max-width: 768px)');
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // This handler is now simplified
  const handleLinkClick = (path: string) => {
    setIsMenuOpen(false);
    navigate(path);
  };
  
  const styles: { [key: string]: React.CSSProperties } = {
    // ... all other styles remain the same
    header: {
      position: 'sticky',
      top: 0,
      zIndex: 50,
      backgroundColor: 'rgba(255, 255, 255, 0.8)',
      backdropFilter: 'blur(10px)',
      boxShadow: '0 1px 3px rgba(0, 0, 0, 0.1)',
    },
    container: { maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem', display: 'flex', justifyContent: 'space-between', alignItems: 'center' },
    logoContainer: { display: 'flex', alignItems: 'center', gap: '0.5rem', textDecoration: 'none', color: 'inherit' },
    logoText: { fontSize: '1.25rem', fontWeight: 'bold', color: '#1e293b' },
    desktopNav: { display: 'flex', alignItems: 'center', gap: '2rem' },
    desktopNavLink: { textDecoration: 'none', color: '#475569', fontSize: '1rem', background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'inherit' },
    desktopCtaButtonContainer: { textDecoration: 'none' },
    desktopCtaButton: { backgroundColor: '#6366f1', color: 'white', fontWeight: '600', borderRadius: '9999px', padding: '0.75rem 1.5rem', border: 'none', cursor: 'pointer' },
    hamburgerButton: { background: 'none', border: 'none', cursor: 'pointer', zIndex: 100 },
    overlay: { position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, backgroundColor: 'rgba(0, 0, 0, 0.5)', zIndex: 80 },
    mobileMenu: { position: 'fixed', top: 0, right: 0, bottom: 0, width: '280px', backgroundColor: 'white', zIndex: 90, padding: '1.5rem', display: 'flex', flexDirection: 'column' },
    mobileMenuHeader: { display: 'flex', justifyContent: 'flex-end', marginBottom: '2rem' },
    mobileNav: { display: 'flex', flexDirection: 'column', gap: '1.5rem' },
    mobileNavLink: { fontSize: '1.25rem', fontWeight: '500', color: '#334155', textDecoration: 'none', background: 'none', border: 'none', cursor: 'pointer', textAlign: 'left', fontFamily: 'inherit' },
  };
  
  return (
    <>
      <header style={styles.header}>
        <div style={styles.container}>
          <Link to="/" style={styles.logoContainer}>
            <Stethoscope color="#6366f1" size={28} />
            <span style={styles.logoText}>Dr. Evelyn Reed</span>
          </Link>
          {!isMobile ? (
            <>
              <nav style={styles.desktopNav}>
                <Link to="/booking" style={styles.desktopNavLink}>Booking</Link>
                <Link to="/courses" style={styles.desktopNavLink}>Courses</Link>
                {/* === THIS IS THE FIX === */}
                <Link to="/about" style={styles.desktopNavLink}>About Me</Link>
              </nav>
              <Link to="/booking" style={styles.desktopCtaButtonContainer}>
                <button style={styles.desktopCtaButton}>Book a Session</button>
              </Link>
            </>
          ) : (
            <button style={styles.hamburgerButton} onClick={() => setIsMenuOpen(true)}>
              <Menu size={28} color="#1e293b" />
            </button>
          )}
        </div>
      </header>
      
      <AnimatePresence>
        {isMenuOpen && isMobile && (
          <>
            <motion.div style={styles.overlay} onClick={() => setIsMenuOpen(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}/>
            <motion.div style={styles.mobileMenu} initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}>
              <div style={styles.mobileMenuHeader}>
                <button style={styles.hamburgerButton} onClick={() => setIsMenuOpen(false)}>
                  <X size={28} color="#1e293b" />
                </button>
              </div>
              <nav style={styles.mobileNav}>
                <button style={styles.mobileNavLink} onClick={() => handleLinkClick('/')}>Home</button>
                <button style={styles.mobileNavLink} onClick={() => handleLinkClick('/booking')}>Booking</button>
                <button style={styles.mobileNavLink} onClick={() => handleLinkClick('/courses')}>Courses</button>
                {/* === THIS IS THE FIX === */}
                <button style={styles.mobileNavLink} onClick={() => handleLinkClick('/about')}>About Me</button>
              </nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;