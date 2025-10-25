import React, { useState } from 'react';
import { Modal, Form, Button } from 'react-bootstrap';

export default function BookingForm({ restaurant, onClose, onContinue }) {
  const [date, setDate] = useState('');
  const [time, setTime] = useState('');
  const [guests, setGuests] = useState('');

  // Generate time options (11 AM to 10 PM)
  const timeOptions = [];
  for (let i = 11; i <= 22; i++) {
    const hour = i % 12 || 12;
    const period = i < 12 ? 'AM' : 'PM';
    timeOptions.push(`${hour}:00 ${period}`);
  }

  // Guest options: 1 to 6 (as in original)
  const guestOptions = Array.from({ length: 6 }, (_, i) => i + 1);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!date || !time || !guests) {
      alert('Please fill all fields');
      return;
    }
    onContinue({ date, time, guests });
  };

  return (
    <Modal show={true} onHide={onClose} centered size="md">
      <Modal.Header closeButton>
        <Modal.Title>Book a Table</Modal.Title>
      </Modal.Header>

      <Modal.Body>
        <h4 className="mb-4">Select Date, Time & Number of Guests</h4>

        <Form onSubmit={handleSubmit}>
          {/* Date */}
          <Form.Group className="mb-3">
            <Form.Label>📅 Date *</Form.Label>
            <Form.Control
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
            />
          </Form.Group>

          {/* Time */}
          <Form.Group className="mb-3">
            <Form.Label>🕒 Time *</Form.Label>
            <Form.Select
              value={time}
              onChange={(e) => setTime(e.target.value)}
              required
            >
              <option value="">Select time</option>
              {timeOptions.map((t) => (
                <option key={t} value={t}>
                  {t}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Guests */}
          <Form.Group className="mb-3">
            <Form.Label>👥 Number of Guests *</Form.Label>
            <Form.Select
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
              required
            >
              <option value="">Number of guests</option>
              {guestOptions.map((g) => (
                <option key={g} value={g}>
                  {g} {g === 1 ? 'guest' : 'guests'}
                </option>
              ))}
            </Form.Select>
          </Form.Group>

          {/* Continue Button */}
          <Button
            type="submit"
            variant="primary"
            className="w-100 py-2 fw-bold"
            style={{
              backgroundColor: '#f58a2c',
              borderColor: '#f58a2c',
              fontSize: '16px',
            }}
          >
            Continue to Table Selection
          </Button>
        </Form>
      </Modal.Body>

      <Modal.Footer>
        <Button
          variant="secondary"
          onClick={onClose}
          className="w-100"
          style={{
            backgroundColor: '#eee',
            color: '#333',
            borderColor: '#ddd',
          }}
        >
          Back to Restaurants
        </Button>
      </Modal.Footer>
    </Modal>
  );
}