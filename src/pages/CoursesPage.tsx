import React from 'react';
import { Link } from 'react-router-dom';
import { courses } from '../utils/data';

const CoursesPage: React.FC = () => {
  const styles: { [key: string]: React.CSSProperties } = {
    page: { maxWidth: '1024px', margin: '0 auto', padding: '4rem 1.5rem' },
    header: { textAlign: 'center', marginBottom: '3rem' },
    h1: { fontSize: '2.5rem', fontWeight: 'bold', color: '#1e293b' },
    p: { fontSize: '1.125rem', color: '#475569', marginTop: '1rem' },
    grid: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' },
    card: { backgroundColor: 'white', padding: '2rem', borderRadius: '1rem', boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1)', textDecoration: 'none', color: 'inherit' },
    cardTitle: { fontSize: '1.25rem', fontWeight: '600', color: '#1e293b' },
    cardDescription: { color: '#475569', marginTop: '0.5rem', marginBottom: '1.5rem' },
    cardLink: { color: '#6366f1', fontWeight: '600' },
  };

  return (
    <div style={styles.page}>
      <div style={styles.header}>
        <h1 style={styles.h1}>Self-Paced Courses</h1>
        <p style={styles.p}>Begin your journey of self-discovery with our expert-led video courses.</p>
      </div>
      <div style={styles.grid}>
        {courses.map(course => (
          <Link to={`/courses/${course.id}`} key={course.id} style={styles.card}>
            <h2 style={styles.cardTitle}>{course.title}</h2>
            <p style={styles.cardDescription}>{course.description}</p>
            <span style={styles.cardLink}>View Course &rarr;</span>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CoursesPage;