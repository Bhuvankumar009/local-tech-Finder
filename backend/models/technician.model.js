const mongoose = require('mongoose');

const Schema = mongoose.Schema;

const serviceSchema = new Schema({
  name: String,
  price: Number,
});

const availabilitySchema = new Schema({
    today: Boolean,
    tomorrow: Boolean,
    week: Boolean
});

const technicianSchema = new Schema({
  name: { type: String, required: true },
  category: { type: String, required: true },
  specialties: [String],
  rating: { type: Number, default: 0 },
  reviews: { type: Number, default: 0 },
  price: { type: Number, required: true },
  location: { type: String, required: true },
  distance: { type: Number, default: 0 },
  available: { type: Boolean, default: true },
  experience: { type: Number, default: 0 },
  phone: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  avatar: { type: String },
  description: { type: String },
  services: [serviceSchema],
  photos: [String],
  availability: availabilitySchema,
}, {
  timestamps: true,
});

const Technician = mongoose.model('Technician', technicianSchema);

module.exports = Technician;