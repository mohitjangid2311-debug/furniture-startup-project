const mongoose = require('mongoose');

const MaterialSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Glass', 'Wood'],
    required: true
  },
  pricePerSqM: {
    type: Number,
    required: true
  },
  thickness: {
    type: Number, // Measured in mm
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Material', MaterialSchema);
