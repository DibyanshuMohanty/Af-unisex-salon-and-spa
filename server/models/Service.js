const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  category: { type: String, enum: ['Hair', 'Skin', 'Makeup', 'Nails', 'Spa'], required: true },
  description: { type: String },
  duration: { type: Number, required: true }, // in minutes
  price: { type: Number, required: true },
  image: { type: String },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Service', serviceSchema);
