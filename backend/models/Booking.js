const mongoose = require('mongoose');

const BookingSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.ObjectId,
    ref: 'User',
    required: true,
  },
  restaurant: {
    type: mongoose.Schema.ObjectId,
    ref: 'Restaurant',
    required: false,
  },
  restaurantName: { type: String },
  tableId: { type: Number, required: true },
  tableName: { type: String, required: true },
  date: { type: Date, required: true },
  time: { type: String, required: true },
  guests: { type: Number, required: true, min: 1, max: 6 },
  fullName: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String, required: true },
  specialRequests: { type: String },
  status: {
    type: String,
    enum: ['pending', 'confirmed', 'rescheduled', 'cancelled'],
    default: 'pending',
  },
  confirmDeadline: { type: Date },
  confirmedAt: { type: Date },
  rescheduleNote: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('Booking', BookingSchema);