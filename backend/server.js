require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');

// Connect Database
if (process.env.MONGO_URI) {
  connectDB();
} else {
  console.log('MONGO_URI is not defined in .env file, skipping DB connection for now.');
}

const app = express();

// Init Middleware
app.use(express.json({ extended: false }));
app.use(cors());

// Define routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/materials', require('./routes/material'));
app.use('/api/processes', require('./routes/process'));
app.use('/api/quotes', require('./routes/quote'));

app.get('/api', (req, res) => res.send('API Running'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
