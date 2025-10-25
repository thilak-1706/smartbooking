import React, { useState } from 'react';
import { Modal, Button, Form, Alert } from 'react-bootstrap';
import API from '../Api';

export default function AuthForm({
  onClose,
  onLoginSuccess,
}) {
  const [isSignIn, setIsSignIn] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      let response;
      if (isSignIn) {
        response = await API.post('/api/auth/login', { email, password });
      } else {
        response = await API.post('/api/auth/register', {
          name: fullName,
          email,
          password,
        });
      }

      const { user, token } = response.data;
      localStorage.setItem('token', token);
      onLoginSuccess(user);
      onClose();
    } catch (err) {
      console.error('Auth error:', err);
      const message =
        err.response?.data?.message ||
        err.message ||
        'Something went wrong';
      setError(message);
    } finally {
      setLoading(false);
    }
  };

  const brandColor = '#f58a2c';

  return (
    <Modal show={true} onHide={onClose} centered>
      <Modal.Body className="p-5">
        <div className="text-center mb-4">
          <h2 className="fw-bold" style={{ color: brandColor, fontSize: '24px' }}>
            SMART BOOKING
          </h2>
          <p className="text-muted mb-0" style={{ fontSize: '14px' }}>
            Restaurant Table Reservation System
          </p>
        </div>

        {/* Error Alert */}
        {error && (
          <Alert variant="danger" className="small" onClose={() => setError('')} dismissible>
            {error}
          </Alert>
        )}

        {/* Sign In / Sign Up Toggle */}
        <div className="d-flex mb-4 rounded overflow-hidden border">
          <Button
            variant={isSignIn ? 'primary' : 'light'}
            onClick={() => setIsSignIn(true)}
            disabled={loading}
            className="flex-fill fw-bold"
            style={isSignIn ? { backgroundColor: brandColor, borderColor: brandColor } : {}}
          >
            Sign In
          </Button>
          <Button
            variant={!isSignIn ? 'primary' : 'light'}
            onClick={() => setIsSignIn(false)}
            disabled={loading}
            className="flex-fill fw-bold"
            style={!isSignIn ? { backgroundColor: brandColor, borderColor: brandColor } : {}}
          >
            Sign Up
          </Button>
        </div>

        {/* Form */}
        <Form onSubmit={handleSubmit}>
          {!isSignIn && (
            <Form.Group className="mb-3 text-start">
              <Form.Label className="text-muted small">Full Name</Form.Label>
              <Form.Control
                type="text"
                placeholder="Your Name"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                disabled={loading}
              />
            </Form.Group>
          )}

          <Form.Group className="mb-3 text-start">
            <Form.Label className="text-muted small">Email</Form.Label>
            <Form.Control
              type="email"
              placeholder="your@email.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              disabled={loading}
            />
          </Form.Group>

          <Form.Group className="mb-3 text-start">
            <Form.Label className="text-muted small">Password</Form.Label>
            <Form.Control
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              disabled={loading}
            />
          </Form.Group>

          <Button
            type="submit"
            disabled={loading}
            className="w-100 fw-bold py-2"
            style={{
              backgroundColor: brandColor,
              borderColor: brandColor,
              fontSize: '16px',
            }}
          >
            {loading ? 'Processing...' : isSignIn ? 'Sign In' : 'Sign Up'}
          </Button>
        </Form>

        {/* Back to Home */}
        <p
          className="text-center mt-3 mb-0 text-muted small"
          style={{ cursor: 'pointer', textDecoration: 'underline' }}
          onClick={onClose}
        >
          Back to Home
        </p>
      </Modal.Body>
    </Modal>
  );
}