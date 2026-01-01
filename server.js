// Load environment variables from .env file
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const connectDB = require('./config/db');
const bookRoutes = require('./routes/books');

// Initialize Express application
const app = express();

// Connect to MongoDB database
connectDB();

// Middleware Configuration

/**
 * CORS Middleware
 * Enables Cross-Origin Resource Sharing to allow frontend requests
 */
app.use(cors());

/**
 * JSON Parser Middleware
 * Parses incoming JSON request bodies
 */
app.use(express.json());

/**
 * URL-encoded Parser Middleware
 * Parses URL-encoded request bodies (for form data)
 */
app.use(express.urlencoded({ extended: true }));

// API Routes

/**
 * Book Routes
 * Handles all book-related endpoints
 */
app.use('/api/books', bookRoutes);

/**
 * Root Endpoint
 * Simple health check endpoint
 */
app.get('/', (req, res) => {
  res.json({
    message: 'Welcome to Smart Library Management System API',
    version: '1.0.0',
    endpoints: {
      'GET /api/books': 'Fetch all books',
      'POST /api/books': 'Add a new book',
      'DELETE /api/books/:id': 'Delete a book by ID'
    }
  });
});

// Error handling for undefined routes
app.use('*', (req, res) => {
  res.status(404).json({
    success: false,
    message: 'Route not found'
  });
});

// Server Configuration
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
  console.log(`API available at http://localhost:${PORT}`);
});
