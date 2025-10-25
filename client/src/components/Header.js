import React from 'react';
import { Navbar, Container, Button, Nav } from 'react-bootstrap';

export default function Header({
  onSignInClick,
  isLoggedIn,
  onSignOut,
  currentUser,
  onGoToDashboard,
  onGoToRestaurants,
}) {
  // Brand color (you can also define this in a CSS variable or SCSS)
  const brandColor = '#f58a2c';

  return (
    <Navbar bg="light" expand="lg" className="border-bottom py-3">
      <Container className="d-flex justify-content-between align-items-center">
        {/* Logo & Subtitle */}
        <div>
          <div className="fs-4 fw-bold" style={{ color: brandColor }}>
            SMART BOOKING
          </div>
          <div className="text-muted small mt-1">Restaurant Table Reservation System</div>
        </div>

        {/* Auth / User Actions */}
        {isLoggedIn ? (
          <Nav className="d-flex gap-2">
            <Button
              variant="outline-secondary"
              size="sm"
              onClick={onGoToDashboard}
              className="fw-bold"
            >
              👤 My Bookings
            </Button>
            <Button
              variant="link"
              onClick={onGoToRestaurants}
              className="fw-bold text-decoration-none"
              style={{ color: brandColor }}
            >
              🍽️ Restaurants
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={onSignOut}
              className="fw-bold"
              style={{ backgroundColor: brandColor, borderColor: brandColor }}
            >
              ↪️ Sign Out
            </Button>
          </Nav>
        ) : (
          <Button
            variant="primary"
            onClick={onSignInClick}
            className="fw-bold"
            style={{ backgroundColor: brandColor, borderColor: brandColor }}
          >
            Sign In
          </Button>
        )}
      </Container>
    </Navbar>
  );
}