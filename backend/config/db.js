const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // using older mongoose compatible options, but newer mongoose removes them
    // so we just do a standard connect
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
