const express = require('express');
const Book = require('../models/Book');

const router = express.Router();

/**
 * @route   POST /api/books
 * @desc    Add a new book to the library collection
 * @access  Public
 */
router.post('/', async (req, res) => {
  try {
    const { title, author, isbn, year } = req.body;

    // Validate required fields
    if (!title || !author || !isbn || !year) {
      return res.status(400).json({
        success: false,
        message: 'Please provide all required fields: title, author, isbn, year'
      });
    }

    // Trim and validate title
    const trimmedTitle = String(title).trim();
    if (trimmedTitle.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Book title must be at least 2 characters long'
      });
    }
    if (trimmedTitle.length > 200) {
      return res.status(400).json({
        success: false,
        message: 'Book title must be less than 200 characters'
      });
    }

    // Trim and validate author
    const trimmedAuthor = String(author).trim();
    if (trimmedAuthor.length < 2) {
      return res.status(400).json({
        success: false,
        message: 'Author name must be at least 2 characters long'
      });
    }
    if (trimmedAuthor.length > 100) {
      return res.status(400).json({
        success: false,
        message: 'Author name must be less than 100 characters'
      });
    }
    if (!/^[a-zA-Z\s\-.']+$/.test(trimmedAuthor)) {
      return res.status(400).json({
        success: false,
        message: 'Author name can only contain letters, spaces, hyphens, and apostrophes'
      });
    }

    // Validate ISBN - minimum 4 digits
    const cleanISBN = String(isbn).trim().replace(/[-\s]/g, '');
    if (!cleanISBN) {
      return res.status(400).json({
        success: false,
        message: 'ISBN is required'
      });
    }
    if (cleanISBN.length < 4) {
      return res.status(400).json({
        success: false,
        message: 'ISBN must be at least 4 digits'
      });
    }

    // Validate year
    const yearNum = parseInt(year);
    const currentYear = new Date().getFullYear();
    if (isNaN(yearNum) || yearNum < 1000 || yearNum > currentYear + 1) {
      return res.status(400).json({
        success: false,
        message: `Publication year must be between 1000 and ${currentYear + 1}`
      });
    }

    // Create new book instance with validated data
    const newBook = new Book({
      title: trimmedTitle,
      author: trimmedAuthor,
      isbn: cleanISBN,
      year: yearNum
    });

    // Save book to database
    const savedBook = await newBook.save();

    res.status(201).json({
      success: true,
      message: 'Book added successfully',
      data: savedBook
    });

  } catch (error) {
    // Handle duplicate ISBN error
    if (error.code === 11000) {
      return res.status(400).json({
        success: false,
        message: 'A book with this ISBN already exists'
      });
    }

    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    // Handle other errors
    console.error('Error adding book:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to add book. Please try again.'
    });
  }
});

/**
 * @route   GET /api/books/search/:isbn
 * @desc    Search for a specific book by ISBN number
 * @access  Public
 */
router.get('/search/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;

    // Search for book by ISBN
    const book = await Book.findOne({ isbn: isbn.trim() });

    // Check if book exists
    if (!book) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ISBN'
      });
    }

    res.status(200).json({
      success: true,
      data: book
    });

  } catch (error) {
    console.error('Error searching book:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to search book. Please try again.'
    });
  }
});

/**
 * @route   GET /api/books
 * @desc    Fetch all books from the library collection
 * @access  Public
 */
router.get('/', async (req, res) => {
  try {
    // Retrieve all books, sorted by creation date (newest first)
    const books = await Book.find().sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: books.length,
      data: books
    });

  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to fetch books. Please try again.'
    });
  }
});

/**
 * @route   DELETE /api/books/isbn/:isbn
 * @desc    Remove a book from the library collection by ISBN
 * @access  Public
 */
router.delete('/isbn/:isbn', async (req, res) => {
  try {
    const { isbn } = req.params;

    // Find and delete the book by ISBN
    const deletedBook = await Book.findOneAndDelete({ isbn: isbn.trim() });

    // Check if book exists
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found with this ISBN'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully by ISBN',
      data: deletedBook
    });

  } catch (error) {
    console.error('Error deleting book by ISBN:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete book. Please try again.'
    });
  }
});

/**
 * @route   DELETE /api/books/:id
 * @desc    Remove a book from the library collection by ID
 * @access  Public
 */
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;

    // Find and delete the book
    const deletedBook = await Book.findByIdAndDelete(id);

    // Check if book exists
    if (!deletedBook) {
      return res.status(404).json({
        success: false,
        message: 'Book not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Book deleted successfully',
      data: deletedBook
    });

  } catch (error) {
    console.error('Error deleting book:', error);
    res.status(500).json({
      success: false,
      message: 'Failed to delete book. Please try again.'
    });
  }
});

module.exports = router;
