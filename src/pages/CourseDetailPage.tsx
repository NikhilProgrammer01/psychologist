import React, { useState } from 'react';
import { useParams } from 'react-router-dom';
import { courses } from '../utils/data';
import { useCourses } from '../context/CourseContext';
import { useRazorpay } from '../hooks/useRazorpay';
import { Lock, PlayCircle } from 'lucide-react';

const CourseDetailPage: React.FC = () => {
  const { courseId } = useParams<{ courseId: string }>();
  const course = courses.find(c => c.id === courseId);
  
  const { purchasedCourses, purchaseCourse } = useCourses();
  const { processPayment } = useRazorpay();
  const [showPaymentForm, setShowPaymentForm] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  if (!course) {
    return <div>Course not found.</div>;
  }

  const isPurchased = purchasedCourses.includes(course.id);

  const handlePurchase = (e: React.FormEvent) => {
    e.preventDefault();
    processPayment({
      amount: course.price,
      name: `Course: ${course.title}`,
      description: 'Full access to all videos',
      prefill: { name, email },
      onSuccess: (response) => {
        alert(`Payment successful! Payment ID: ${response.razorpay_payment_id}`);
        purchaseCourse(course.id);
        setShowPaymentForm(false);
      },
    });
  };
  
  const styles: { [key: string]: React.CSSProperties } = {
    page: { maxWidth: '1024px', margin: '0 auto', padding: '4rem 1.5rem' },
    header: { marginBottom: '3rem', borderBottom: '1px solid #e2e8f0', paddingBottom: '2rem' },
    h1: { fontSize: '2.5rem', fontWeight: 'bold', color: '#1e293b' },
    p: { fontSize: '1.125rem', color: '#475569', marginTop: '1rem' },
    videoList: { display: 'flex', flexDirection: 'column', gap: '1rem' },
    videoItem: { display: 'flex', alignItems: 'center', padding: '1rem', backgroundColor: 'white', borderRadius: '0.5rem', boxShadow: '0 1px 3px rgba(0,0,0,0.05)' },
    videoIcon: { marginRight: '1rem', color: '#64748b' },
    videoTitle: { flex: 1, fontSize: '1.125rem' },
    purchaseButton: { backgroundColor: '#10b981', color: 'white', fontWeight: '600', borderRadius: '9999px', padding: '0.75rem 1.5rem', border: 'none', cursor: 'pointer', marginTop: '2rem' },
    formContainer: { backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', marginTop: '2rem' },
    input: { width: '100%', padding: '0.5rem 1rem', border: '1px solid #cbd5e1', borderRadius: '0.5rem', boxSizing: 'border-box', marginBottom: '1rem' },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.h1}>{course.title}</h1>
        <p style={styles.p}>{course.description}</p>
      </div>

      <div style={styles.videoList}>
        {course.videos.map((video, index) => {
          const isLocked = index > 0 && !isPurchased;
          return (
            <div key={video.id} style={{ ...styles.videoItem, opacity: isLocked ? 0.6 : 1 }}>
              <div style={styles.videoIcon}>{isLocked ? <Lock /> : <PlayCircle color="#10b981"/>}</div>
              <span style={styles.videoTitle}>{video.title}</span>
              {!isLocked && <a href={video.url} target="_blank" rel="noopener noreferrer">Watch</a>}
            </div>
          );
        })}
      </div>
      
      {!isPurchased && !showPaymentForm && (
        <button style={styles.purchaseButton} onClick={() => setShowPaymentForm(true)}>
          Purchase Course to Unlock (₹{course.price})
        </button>
      )}

      {showPaymentForm && (
        <div style={styles.formContainer}>
          <h3>Enter Details to Purchase</h3>
          <form onSubmit={handlePurchase}>
            <input type="text" placeholder="Full Name" value={name} onChange={e => setName(e.target.value)} style={styles.input} required />
            <input type="email" placeholder="Email Address" value={email} onChange={e => setEmail(e.target.value)} style={styles.input} required />
            <button type="submit" style={styles.purchaseButton}>Pay Now</button>
          </form>
        </div>
      )}
    </div>
  );
};

export default CourseDetailPage;