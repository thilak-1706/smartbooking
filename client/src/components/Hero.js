import React from 'react';
import { Container, Button } from 'react-bootstrap';

export default function Hero({ onBookClick }) {
  const brandColor = '#f58a2c';

  return (
    <section className="py-5 py-md-8 text-center">
      <Container>
        <h1 className="mb-4 fs-1 fw-bold" style={{ lineHeight: 1.2, color: '#333' }}>
          Book Your Perfect Dining Experience
        </h1>
        <p className="text-muted mb-5 mx-auto" style={{ fontSize: '18px', maxWidth: '700px' }}>
          Experience seamless table reservations with our smart booking system.
          Choose your restaurant and reserve your table in seconds.
        </p>
        <Button
          variant="primary"
          size="lg"
          onClick={onBookClick}
          className="fw-bold px-4 py-3"
          style={{
            backgroundColor: brandColor,
            borderColor: brandColor,
            fontSize: '16px',
          }}
        >
          Sign In to Book a Table
        </Button>
      </Container>
    </section>
  );
}