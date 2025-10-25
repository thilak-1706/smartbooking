import React, { useEffect, useState } from 'react';
import { Container, Row, Col, Card, Button, Badge, Alert } from 'react-bootstrap';
import API from '../Api';

export default function MyBookings({ onNewBooking }) {
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchBookings = async () => {
    try {
      setLoading(true);
      const { data } = await API.get('/api/bookings');
      setBookings(data.bookings || []);
    } catch (e) {
      setError('Failed to load bookings');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
    const id = setInterval(fetchBookings, 10000);
    return () => clearInterval(id);
  }, []);

  const handleConfirm = async (id) => {
    try {
      await API.patch(`/api/bookings/${id}/confirm`);
      fetchBookings();
    } catch (e) {
      alert(e?.response?.data?.message || 'Failed to confirm');
    }
  };

  const handleCancel = async (id) => {
    try {
      await API.patch(`/api/bookings/${id}/cancel`);
      fetchBookings();
    } catch {
      alert('Failed to cancel');
    }
  };

  const handleDelete = async (booking) => {
    const prevBookings = [...bookings];
    setBookings((prev) => prev.filter((b) => b._id !== booking._id));

    try {
      if (booking.status !== 'cancelled') {
        await API.patch(`/api/bookings/${booking._id}/cancel`);
      }
      await API.delete(`/api/bookings/${booking._id}`);
    } catch {
      alert('Failed to delete');
      setBookings(prevBookings);
    }
  };

  const remainingSeconds = (deadline) => {
    if (!deadline) return 0;
    const diffMs = new Date(deadline) - new Date();
    return Math.max(0, Math.floor(diffMs / 1000));
  };

  if (loading) {
    return (
      <Container className="py-5">
        <div className="text-center">Loading...</div>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="py-5">
        <Alert variant="danger" className="text-center">
          {error}
        </Alert>
      </Container>
    );
  }

  // Status badge variant mapping
  const getBadgeVariant = (status) => {
    switch (status) {
      case 'pending': return 'warning';
      case 'confirmed': return 'success';
      case 'cancelled': return 'danger';
      case 'rescheduled': return 'info';
      default: return 'secondary';
    }
  };

  // Custom badge style for capitalization and padding
  const badgeStyle = {
    textTransform: 'capitalize',
    fontWeight: 'bold',
    fontSize: '0.875rem',
    padding: '0.35rem 0.75rem',
  };

  return (
    <Container className="py-5">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="fw-bold" style={{ fontSize: '2rem' }}>
          My Bookings
        </h1>
        <Button
          variant="primary"
          onClick={onNewBooking}
          className="fw-bold"
          style={{
            backgroundColor: '#f58a2c',
            borderColor: '#f58a2c',
            borderRadius: '8px',
          }}
        >
          New Booking
        </Button>
      </div>

      {bookings.length === 0 ? (
        <Alert
          variant="warning"
          className="text-center mt-4"
          style={{ backgroundColor: '#fff8e6', borderColor: '#ffe1b2', color: '#b75b00' }}
        >
          No bookings yet.
        </Alert>
      ) : (
        <div className="d-flex flex-column gap-4">
          {bookings.map((b) => {
            const secondsLeft = remainingSeconds(b.confirmDeadline);
            const minutes = Math.floor(secondsLeft / 60);
            const canConfirm = b.status === 'pending' && secondsLeft > 0;

            return (
              <Card
                key={b._id}
                className="border"
                style={{
                  borderRadius: '12px',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.1)',
                  transition: 'opacity 0.2s ease',
                }}
              >
                <Card.Body>
                  {/* Card Header: Restaurant + Status */}
                  <div className="d-flex justify-content-between align-items-start mb-3">
                    <div>
                      <div className="fs-5 fw-bold">
                        {b.restaurant?.name || b.restaurantName || 'Restaurant'}
                      </div>
                      <div className="text-muted small mt-1">
                        {b.tableName} • {new Date(b.date).toDateString()} at {b.time}
                      </div>
                      <div className="text-muted small">👥 {b.guests} guests</div>
                    </div>
                    <Badge
                      bg=""
                      className="text-white"
                      style={{
                        ...badgeStyle,
                        backgroundColor: getBadgeVariant(b.status) === 'warning'
                          ? '#f2c94c'
                          : getBadgeVariant(b.status) === 'success'
                          ? '#27ae60'
                          : getBadgeVariant(b.status) === 'danger'
                          ? '#eb5757'
                          : getBadgeVariant(b.status) === 'info'
                          ? '#2d9cdb'
                          : '#999',
                      }}
                    >
                      {b.status}
                    </Badge>
                  </div>

                  {/* Confirm Notice */}
                  {b.status === 'pending' && (
                    <Alert
                      variant="warning"
                      className="small fw-semibold mt-2 mb-3 p-2"
                      style={{ backgroundColor: '#fff8e6', borderColor: '#ffe1b2', color: '#b75b00' }}
                    >
                      ⏰ Please confirm your booking within {minutes} minutes
                    </Alert>
                  )}

                  {/* Reschedule Notice */}
                  {b.status === 'rescheduled' && b.rescheduleNote && (
                    <Alert
                      variant="info"
                      className="small fw-semibold mt-2 mb-3 p-2"
                      style={{ backgroundColor: '#e9f5ff', borderColor: '#bfe2ff', color: '#0b75c9' }}
                    >
                      ℹ️ {b.rescheduleNote}
                    </Alert>
                  )}

                  {/* Contact Info Grid */}
                  <div className="d-grid gap-2 mt-2" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))' }}>
                    <div>📅 {new Date(b.date).toDateString()}</div>
                    <div>⏰ {b.time}</div>
                    <div>📞 {b.phone || b.contact}</div>
                    <div>✉️ {b.email}</div>
                  </div>

                  {/* Action Buttons */}
                  <div className="d-flex justify-content-end gap-2 mt-3">
                    {b.status === 'pending' && (
                      <>
                        <Button
                          variant="warning"
                          onClick={() => handleConfirm(b._id)}
                          disabled={!canConfirm}
                          className="fw-bold"
                          style={{
                            backgroundColor: '#f58a2c',
                            borderColor: '#f58a2c',
                            opacity: canConfirm ? 1 : 0.6,
                            cursor: canConfirm ? 'pointer' : 'not-allowed',
                          }}
                        >
                          Confirm Booking
                        </Button>
                        <Button
                          variant="danger"
                          onClick={() => handleCancel(b._id)}
                          className="fw-bold"
                        >
                          Cancel
                        </Button>
                      </>
                    )}

                    {b.status === 'confirmed' && (
                      <Button
                        variant="danger"
                        onClick={() => handleCancel(b._id)}
                        className="fw-bold"
                      >
                        Cancel
                      </Button>
                    )}

                    {(b.status === 'cancelled' || b.status === 'rescheduled') && (
                      <Button
                        variant="secondary"
                        onClick={() => handleDelete(b)}
                        className="fw-bold"
                        style={{ backgroundColor: '#757575', borderColor: '#757575' }}
                      >
                        Delete Booking
                      </Button>
                    )}
                  </div>
                </Card.Body>
              </Card>
            );
          })}
        </div>
      )}
    </Container>
  );
}