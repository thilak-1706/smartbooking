import React from 'react';

const features = [
  {
    title: 'Instant Booking',
    description: 'Reserve tables in seconds with real-time availability.',
    icon: '📅', // Calendar
  },
  {
    title: 'Flexible Timings',
    description: 'Choose your preferred time slots with ease.',
    icon: '⏰', // Clock
  },
  {
    title: 'Easy Management',
    description: 'Manage reservations effortlessly from one dashboard.',
    icon: '📞', // Phone / Call
  },
];

export default function Features() {
  return (
    <section style={styles.featuresSection}>
      {features.map((feature, index) => (
        <div key={index} style={styles.card}>
          <div style={styles.icon}>{feature.icon}</div>
          <h3 style={styles.cardTitle}>{feature.title}</h3>
          <p style={styles.cardText}>{feature.description}</p>
        </div>
      ))}
    </section>
  );
}

const styles = {
  featuresSection: {
    display: 'flex',
    justifyContent: 'center',
    gap: '30px',
    padding: '60px 20px',
    flexWrap: 'wrap',
  },
  card: {
    backgroundColor: 'white',
    border: '1px solid #eee',
    borderRadius: '8px',
    padding: '30px',
    textAlign: 'center',
    width: '300px',
    boxShadow: '0 2px 10px rgba(0,0,0,0.05)',
    transition: 'transform 0.3s ease',
  },
  icon: {
    fontSize: '32px',
    marginBottom: '16px',
  },
  cardTitle: {
    fontSize: '20px',
    marginBottom: '12px',
    color: '#333',
  },
  cardText: {
    fontSize: '15px',
    color: '#777',
  },
};
