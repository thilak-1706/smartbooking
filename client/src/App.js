import React, { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css'; // Import Bootstrap CSS
import Header from './components/Header';
import Hero from './components/Hero';
import Features from './components/Features';
import Footer from './components/Footer';
import AuthForm from './components/AuthForm';
import RestaurantList from './components/RestaurantList';
import MyBookings from './components/MyBookings';

function App() {
  const [showAuthForm, setShowAuthForm] = useState(false);
  const [authMode, setAuthMode] = useState('signin');
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [view, setView] = useState('restaurants');

  // Auth handlers
  const handleOpenAuth = (mode = 'signin') => {
    setAuthMode(mode);
    setShowAuthForm(true);
  };

  const handleCloseAuth = () => setShowAuthForm(false);
  const handleSwitchToSignUp = () => setAuthMode('signup');
  const handleSwitchToSignIn = () => setAuthMode('signin');

  const handleLoginSuccess = (user) => {
    setCurrentUser(user);
    setIsLoggedIn(true);
    setShowAuthForm(false);
    setView('restaurants');
  };

  const handleSignOut = () => {
    setIsLoggedIn(false);
    setCurrentUser(null);
    localStorage.removeItem('token');
    setView('restaurants');
  };

  const handleBookingCreated = () => {
    setView('dashboard');
  };

  // Note: handleBookTable is passed but not used here directly

  return (
    <div className="min-vh-100 d-flex flex-column bg-light text-dark" style={{ fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif" }}>
      {/* Header */}
      <Header
        onSignInClick={() => handleOpenAuth('signin')}
        isLoggedIn={isLoggedIn}
        onSignOut={handleSignOut}
        currentUser={currentUser}
        onGoToDashboard={() => setView('dashboard')}
        onGoToRestaurants={() => setView('restaurants')}
      />

      {/* Main Content */}
      <main className="flex-grow-1">
        {isLoggedIn ? (
          view === 'dashboard' ? (
            <MyBookings onNewBooking={() => setView('restaurants')} />
          ) : (
            <RestaurantList onBookTable={() => {}} onBookingCreated={handleBookingCreated} />
          )
        ) : (
          <>
            <Hero onBookClick={() => handleOpenAuth('signin')} />
            <Features />
          </>
        )}
      </main>

      {/* Footer */}
      <Footer />

      {/* Auth Modal (assuming AuthForm uses a modal) */}
      {showAuthForm && (
        <AuthForm
          mode={authMode}
          onClose={handleCloseAuth}
          onSwitchToSignUp={handleSwitchToSignUp}
          onSwitchToSignIn={handleSwitchToSignIn}
          onLoginSuccess={handleLoginSuccess}
        />
      )}
    </div>
  );
}

export default App;