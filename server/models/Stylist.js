const mongoose = require('mongoose');

const stylistSchema = new mongoose.Schema({
  name: { type: String, required: true },
  photo: { type: String },
  experience: { type: String },
  specializations: [{ type: String }],
  availability: [{ type: String }], // Array of available days/hours or specific dates
  leaves: [{ type: Date }],
  rating: { type: Number, default: 5.0 }
}, { timestamps: true });

module.exports = mongoose.model('Stylist', stylistSchema);
