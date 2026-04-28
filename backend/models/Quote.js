const mongoose = require('mongoose');

const QuoteSchema = new mongoose.Schema({
  clientName: {
    type: String,
    required: true
  },
  materialUsed: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Material',
    required: true
  },
  width: {
    type: Number, // in mm
    required: true
  },
  height: {
    type: Number, // in mm
    required: true
  },
  totalArea: {
    type: Number, // in SqM
    required: true
  },
  totalPerimeter: {
    type: Number, // in Linear Meters
    required: true
  },
  processesApplied: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Process'
  }],
  grandTotal: {
    type: Number,
    required: true
  },
  date: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Quote', QuoteSchema);
