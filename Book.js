const mongoose = require('mongoose');

/**
 * Book Schema Definition
 * Defines the structure of book documents in MongoDB with comprehensive validation
 */
const bookSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Book title is required'],
    trim: true,
    minlength: [2, 'Book title must be at least 2 characters long'],
    maxlength: [200, 'Book title must be less than 200 characters']
  },
  author: {
    type: String,
    required: [true, 'Author name is required'],
    trim: true,
    minlength: [2, 'Author name must be at least 2 characters long'],
    maxlength: [100, 'Author name must be less than 100 characters'],
    validate: {
      validator: function(v) {
        return /^[a-zA-Z\s\-.']+$/.test(v);
      },
      message: 'Author name can only contain letters, spaces, hyphens, and apostrophes'
    }
  },
  isbn: {
    type: String,
    required: [true, 'ISBN number is required'],
    unique: true,
    trim: true,
    minlength: [4, 'ISBN must be at least 4 digits']
  },
  year: {
    type: Number,
    required: [true, 'Publication year is required'],
    min: [1000, 'Publication year must be 1000 or later'],
    max: [new Date().getFullYear() + 1, 'Publication year cannot be in the future'],
    validate: {
      validator: Number.isInteger,
      message: 'Publication year must be a whole number'
    }
  }
}, {
  timestamps: true // Automatically adds createdAt and updatedAt fields
});

// Create and export the Book model
const Book = mongoose.model('Book', bookSchema);

module.exports = Book;
