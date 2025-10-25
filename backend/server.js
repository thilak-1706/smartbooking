const express = require('express');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const authRoutes = require('./routes/authRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');

dotenv.config();
connectDB();

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('combined'));
app.use(express.json({ limit: '10mb' }));

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/bookings', bookingRoutes);

// Background task: auto-reschedule expired pending bookings every minute
const Booking = require('./models/Booking');
setInterval(async () => {
  try {
    const now = new Date();
    const expired = await Booking.find({ status: 'pending', confirmDeadline: { $lt: now } });
    for (const booking of expired) {
      booking.status = 'rescheduled';
      booking.rescheduleNote = 'Auto-rescheduled due to missed confirmation window';
      await booking.save();
    }
  } catch (e) {
    console.error('Auto-reschedule job failed', e);
  }
}, 60 * 1000);

// Test route
app.get('/', (req, res) => {
  res.json({ message: 'Smart Booking API is running!' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`✅ Server running on port ${PORT}`);
});