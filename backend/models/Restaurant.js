const mongoose = require('mongoose');

const RestaurantSchema = new mongoose.Schema({
  name: { type: String, required: true },
  rating: { type: Number, required: true },
  location: { type: String, required: true },
  phone: { type: String, required: true },
  cuisine: { type: String, required: true },
  description: { type: String },
  branches: [{ type: String }],
}, { timestamps: true });

module.exports = mongoose.model('Restaurant', RestaurantSchema);