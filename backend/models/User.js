const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true
  },
  email: {
    type: String,
    required: true,
    unique: true
  },
  password: {
    type: String, // Will be hashed via bcrypt
    required: true
  },
  role: {
    type: String,
    enum: ['admin', 'staff'],
    default: 'staff',
    required: true
  }
}, { timestamps: true });

module.exports = mongoose.model('User', UserSchema);
