const mongoose = require('mongoose');

const ProcessSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  category: {
    type: String,
    enum: ['Glass', 'Wood'],
    required: true
  },
  priceType: {
    type: String,
    enum: ['Per_SqM', 'Per_Linear_Meter'],
    required: true
  },
  price: {
    type: Number,
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('Process', ProcessSchema);
