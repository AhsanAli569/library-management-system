const mongoose = require('mongoose');

/**
 * Database Connection Function
 * Connects to MongoDB using Mongoose
 */
const connectDB = async () => {
  try {
    // Connect to MongoDB with configuration options
    const conn = await mongoose.connect(process.env.MONGODB_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1); // Exit process with failure
  }
};

module.exports = connectDB;
