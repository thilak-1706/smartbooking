import React, { useState } from 'react';

export default function BookingConfirmation({
  bookingData,
  onBack,
  onSubmit,
}) {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '+91 ',
    specialRequests: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.fullName || !formData.email || !formData.phone) {
      alert('Please fill all required fields');
      return;
    }
    onSubmit({ ...bookingData, ...formData });
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modal}>
        <div style={styles.header}>
          <h3 style={styles.title}>Book a Table</h3>
          <button onClick={onBack} style={styles.closeBtn}>×</button>
        </div>

        <h4 style={styles.subtitle}>Complete Your Booking</h4>
        <p style={styles.infoText}>
          {bookingData.table.name} • {bookingData.guests} guests • {bookingData.date} at {bookingData.time}
        </p>

        <form onSubmit={handleSubmit} style={styles.form}>
          {/* Full Name */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Full Name *</label>
            <input
              type="text"
              name="fullName"
              placeholder="Your name"
              value={formData.fullName}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Email */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Email *</label>
            <input
              type="email"
              name="email"
              placeholder="your@email.com"
              value={formData.email}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Phone Number */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Phone Number *</label>
            <input
              type="tel"
              name="phone"
              placeholder="+91 98765 43210"
              value={formData.phone}
              onChange={handleChange}
              style={styles.input}
              required
            />
          </div>

          {/* Special Requests */}
          <div style={styles.fieldGroup}>
            <label style={styles.label}>Special Requests (Optional)</label>
            <textarea
              name="specialRequests"
              placeholder="Any dietary restrictions or special requirements..."
              value={formData.specialRequests}
              onChange={handleChange}
              style={styles.textarea}
            />
          </div>

          {/* Submit Button */}
          <button type="submit" style={styles.confirmBtn}>
            Confirm Booking
          </button>
        </form>

        <button onClick={onBack} style={styles.backBtn}>
          Back
        </button>
      </div>
    </div>
  );
}

const styles = {
  overlay: {
    position: 'fixed',
    top: 0,
    left: 0,
    width: '100%',
    height: '100%',
    backgroundColor: 'rgba(0,0,0,0.5)',
    display: 'flex',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  modal: {
    backgroundColor: 'white',
    padding: '30px',
    borderRadius: '10px',
    boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
    width: '90%',
    maxWidth: '600px',
    maxHeight: '90vh',
    overflowY: 'auto',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: '20px',
  },
  title: {
    fontSize: '20px',
    fontWeight: 'bold',
    color: '#333',
  },
  closeBtn: {
    background: 'none',
    border: 'none',
    fontSize: '24px',
    cursor: 'pointer',
    color: '#888',
  },
  subtitle: {
    fontSize: '18px',
    marginBottom: '10px',
    color: '#333',
  },
  infoText: {
    fontSize: '14px',
    color: '#555',
    marginBottom: '20px',
  },
  form: {
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  fieldGroup: {
    textAlign: 'left',
  },
  label: {
    display: 'block',
    marginBottom: '5px',
    fontSize: '14px',
    color: '#555',
  },
  input: {
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
  },
  textarea: {
    width: '100%',
    padding: '10px',
    borderRadius: '6px',
    border: '1px solid #ddd',
    fontSize: '14px',
    outline: 'none',
    minHeight: '80px',
    resize: 'vertical',
  },
  confirmBtn: {
    backgroundColor: '#f58a2c',
    color: 'white',
    border: 'none',
    padding: '12px',
    borderRadius: '6px',
    fontSize: '16px',
    fontWeight: 'bold',
    cursor: 'pointer',
    marginTop: '10px',
    width: '100%',
  },
  backBtn: {
    marginTop: '20px',
    backgroundColor: '#eee',
    color: '#333',
    border: 'none',
    padding: '10px',
    borderRadius: '6px',
    fontSize: '14px',
    cursor: 'pointer',
    width: '100%',
  },
};