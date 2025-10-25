const express = require('express');
const Booking = require('../models/Booking');
const Restaurant = require('../models/Restaurant');
const { protect } = require('../middleware/auth');

const router = express.Router();

// GET /api/bookings/availability → table availability by restaurant/date/time
router.get('/availability', protect, async (req, res) => {
  try {
    const { date, time, guests } = req.query;

    // Base tables definition (same as client): 3 tables for capacities 2..6
    const baseTables = [
      // Capacity 1 (new: 3 tables)
      { id: 16, name: 'Table 16', capacity: 1 },
      { id: 17, name: 'Table 17', capacity: 1 },
      { id: 18, name: 'Table 18', capacity: 1 },
      { id: 1, name: 'Table 1', capacity: 2 },
      { id: 2, name: 'Table 2', capacity: 2 },
      { id: 3, name: 'Table 3', capacity: 2 },
      { id: 13, name: 'Table 13', capacity: 3 },
      { id: 14, name: 'Table 14', capacity: 3 },
      { id: 15, name: 'Table 15', capacity: 3 },
      { id: 4, name: 'Table 4', capacity: 4 },
      { id: 5, name: 'Table 5', capacity: 4 },
      { id: 6, name: 'Table 6', capacity: 4 },
      { id: 7, name: 'Table 7', capacity: 5 },
      { id: 8, name: 'Table 8', capacity: 5 },
      { id: 9, name: 'Table 9', capacity: 5 },
      { id: 10, name: 'Table 10', capacity: 6 },
      { id: 11, name: 'Table 11', capacity: 6 },
      { id: 12, name: 'Table 12', capacity: 6 },
    ];

    const selectedGuests = Number(guests);
    const tables = baseTables.filter(t => selectedGuests ? t.capacity === selectedGuests : true);

    // Find bookings for the exact date and time and same restaurant (if provided)
    const day = new Date(date);
    const startOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    const endOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);

    const query = {
      date: { $gte: startOfDay, $lt: endOfDay },
      time,
    };
    // Do not filter by restaurant; our tables are global in this app demo

    const bookings = await Booking.find(query);
    const now = new Date();
    const availability = tables.map((t) => {
      // default available
      let status = 'Available';
      const b = bookings.find(bk => bk.tableId === t.id);
      if (b) {
        if (b.status === 'confirmed') status = 'Confirmed';
        else if (b.status === 'pending' && b.confirmDeadline && b.confirmDeadline > now) status = 'Pending';
      }
      return { id: t.id, name: t.name, capacity: t.capacity, status };
    });

    res.json({ success: true, tables: availability });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// POST /api/bookings → Create a new booking (pending with 10 min confirm window)
router.post('/', protect, async (req, res) => {
  try {
    const {
      restaurantId,
      restaurantName,
      tableId,
      tableName,
      date,
      time,
      guests,
      fullName,
      email,
      phone,
      specialRequests,
    } = req.body;

    // Validate restaurant when id is provided
    let restaurant = null;
    if (restaurantId) {
      restaurant = await Restaurant.findById(restaurantId);
      if (!restaurant) {
        return res.status(404).json({ message: 'Restaurant not found' });
      }
    }

    // Prevent double booking: same date/time/table already confirmed or pending within window
    const day = new Date(date);
    const startOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate());
    const endOfDay = new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1);
    const conflicting = await Booking.findOne({
      date: { $gte: startOfDay, $lt: endOfDay },
      time,
      tableId,
      $or: [
        { status: 'confirmed' },
        { status: 'pending', confirmDeadline: { $gt: new Date() } },
      ],
    });
    if (conflicting) {
      return res.status(409).json({ message: 'This table is not available for the selected time.' });
    }

    // Create booking as pending with a confirmation deadline
    const confirmDeadline = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    const booking = await Booking.create({
      user: req.user.id,
      restaurant: restaurantId || undefined,
      restaurantName: restaurant?.name || restaurantName,
      tableId,
      tableName,
      date: new Date(date),
      time,
      guests,
      fullName,
      email,
      phone,
      specialRequests,
      status: 'pending',
      confirmDeadline,
    });

    res.status(201).json({
      success: true,
      message: 'Booking created. Please confirm within 10 minutes.',
      booking,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// GET /api/bookings → Get user's bookings
router.get('/', protect, async (req, res) => {
  try {
    const bookings = await Booking.find({ user: req.user.id })
      .populate('restaurant', 'name location')
      .sort({ createdAt: -1 });

    res.json({ success: true, bookings });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/bookings/:id/confirm → confirm pending booking
router.patch('/:id/confirm', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status !== 'pending') {
      return res.status(400).json({ message: 'Only pending bookings can be confirmed' });
    }
    if (booking.confirmDeadline && booking.confirmDeadline < new Date()) {
      return res.status(400).json({ message: 'Confirmation window expired' });
    }
    booking.status = 'confirmed';
    booking.confirmedAt = new Date();
    await booking.save();
    res.json({ success: true, message: 'Booking confirmed', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// PATCH /api/bookings/:id/cancel → cancel booking
router.patch('/:id/cancel', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    booking.status = 'cancelled';
    await booking.save();
    res.json({ success: true, message: 'Booking cancelled', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});

// DELETE /api/bookings/:id → permanently delete cancelled booking
router.delete('/:id', protect, async (req, res) => {
  try {
    const booking = await Booking.findOne({ _id: req.params.id, user: req.user.id });
    if (!booking) return res.status(404).json({ message: 'Booking not found' });
    if (booking.status !== 'cancelled') {
      return res.status(400).json({ message: 'Only cancelled bookings can be deleted' });
    }
    await booking.deleteOne();
    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
});


module.exports = router;