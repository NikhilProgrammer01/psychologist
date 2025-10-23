import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { faqItems } from '../utils/data';
import { ChevronDown } from 'lucide-react';

const FaqSection: React.FC = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const styles: { [key: string]: React.CSSProperties } = {
    section: { padding: '6rem 0', backgroundColor: 'white' },
    container: { maxWidth: '768px', margin: '0 auto', padding: '0 1.5rem' },
    headerText: { textAlign: 'center', marginBottom: '4rem' },
    h2: { fontSize: '2.25rem', fontWeight: 'bold', color: '#0f172a' },
    accordion: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    item: { borderBottom: '1px solid #e2e8f0' },
    question: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center',
      width: '100%',
      padding: '1rem 0',
      textAlign: 'left',
      background: 'none',
      border: 'none',
      cursor: 'pointer',
      fontSize: '1.125rem',
      fontWeight: '600',
    },
    answer: { padding: '0 0 1rem', color: '#475569', lineHeight: 1.6 },
  };

  return (
    <section style={styles.section}>
      <div style={styles.container}>
        <div style={styles.headerText}>
          <h2 style={styles.h2}>Frequently Asked Questions</h2>
        </div>
        <div style={styles.accordion}>
          {faqItems.map((item, index) => (
            <div key={index} style={styles.item}>
              <button style={styles.question} onClick={() => setOpenIndex(openIndex === index ? null : index)}>
                <span>{item.question}</span>
                <motion.div animate={{ rotate: openIndex === index ? 180 : 0 }}>
                  <ChevronDown />
                </motion.div>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    style={{ overflow: 'hidden' }}
                  >
                    <p style={styles.answer}>{item.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FaqSection;