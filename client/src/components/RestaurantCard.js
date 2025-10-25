import React, { useState } from 'react';
import { Card, Button } from 'react-bootstrap';
import BookingForm from './BookingForm';
import TableSelection from './TableSelection';
import BookingConfirmation from './BookingConfirmation';
import API from '../Api';

export default function RestaurantCard({ restaurant, onBook }) {
  const [showBookingForm, setShowBookingForm] = useState(false);
  const [showTableSelection, setShowTableSelection] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [currentBooking, setCurrentBooking] = useState(null);
  const [conflictMessage, setConflictMessage] = useState('');

  const handleOpenBooking = () => setShowBookingForm(true);
  const handleCloseBooking = () => setShowBookingForm(false);

  const handleContinueToTable = (bookingData) => {
    setCurrentBooking(bookingData);
    setShowBookingForm(false);
    setShowTableSelection(true);
  };

  const handleConfirmTable = (finalBooking) => {
    setCurrentBooking(finalBooking);
    setShowTableSelection(false);
    setShowConfirmation(true);
  };

  const handleFinalConfirm = async (finalData) => {
    try {
      await API.post('/api/bookings', {
        restaurantName: restaurant.name,
        tableId: finalData.table.id,
        tableName: finalData.table.name,
        date: finalData.date,
        time: finalData.time,
        guests: Number(finalData.guests),
        fullName: finalData.fullName,
        email: finalData.email,
        phone: finalData.phone,
        specialRequests: finalData.specialRequests,
      });
      setShowConfirmation(false);
      if (typeof onBook === 'function') onBook();
    } catch (e) {
      const isConflict = e?.response?.status === 409;
      setConflictMessage(
        isConflict
          ? 'This table just became unavailable. Please choose another table.'
          : 'Could not create booking. Please choose another table.'
      );
      setShowConfirmation(false);
      setShowTableSelection(true);
    }
  };

  const brandColor = '#f58a2c';

  return (
    <Card
      className="h-100 shadow-sm border-0"
      style={{
        transition: 'transform 0.3s ease',
        borderRadius: '8px',
      }}
    >
      <Card.Body className="text-center">
        <Card.Title
          className="mb-2"
          style={{ fontSize: '20px', color: '#333' }}
        >
          {restaurant.name}
        </Card.Title>

        <div className="mb-3" style={{ fontSize: '16px', color: brandColor }}>
          ⭐ {restaurant.rating}
        </div>

        <div className="text-start mb-3 text-muted" style={{ fontSize: '14px' }}>
          <div className="mb-1">📍 {restaurant.location}</div>
          <div className="mb-1">📞 {restaurant.phone}</div>
          <div>🍽️ {restaurant.cuisine}</div>
        </div>

        <Button
          variant="primary"
          className="w-100 fw-bold py-2"
          onClick={handleOpenBooking}
          style={{
            backgroundColor: brandColor,
            borderColor: brandColor,
            borderRadius: '6px',
          }}
        >
          Book a Table
        </Button>
      </Card.Body>

      {/* Modals (will be converted to React Bootstrap Modals separately) */}
      {showBookingForm && (
        <BookingForm
          restaurant={restaurant}
          onClose={handleCloseBooking}
          onContinue={handleContinueToTable}
        />
      )}

      {showTableSelection && currentBooking && (
        <TableSelection
          bookingData={currentBooking}
          restaurant={restaurant}
          message={conflictMessage}
          onBack={() => {
            setShowTableSelection(false);
            setShowBookingForm(true);
          }}
          onConfirm={handleConfirmTable}
        />
      )}

      {showConfirmation && currentBooking && (
        <BookingConfirmation
          bookingData={currentBooking}
          onBack={() => {
            setShowConfirmation(false);
            setShowTableSelection(true);
          }}
          onSubmit={handleFinalConfirm}
        />
      )}
    </Card>
  );
}