import React, { useState } from 'react';
import './BookForm.css';

/**
 * BookForm Component
 * A functional component for entering new book information
 * 
 * @param {Function} onBookAdded - Callback function to notify parent when a book is added
 */
const BookForm = ({ onBookAdded }) => {
  // State management for form inputs using useState hook
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    isbn: '',
    year: ''
  });

  // State for loading and error handling
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  /**
   * Handle input changes
   * Updates form state when user types in input fields
   */
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prevState => ({
      ...prevState,
      [name]: value
    }));
    // Clear error and success messages when user starts typing
    setError('');
    setSuccess('');
  };

  /**
   * Validate input fields
   * Returns error message if validation fails, null if valid
   */
  const validateForm = () => {
    // Check for empty fields
    if (!formData.title.trim()) {
      return 'Book title is required';
    }
    if (!formData.author.trim()) {
      return 'Author name is required';
    }
    if (!formData.isbn.trim()) {
      return 'ISBN number is required';
    }
    if (!formData.year) {
      return 'Publication year is required';
    }

    // Validate title length
    if (formData.title.trim().length < 2) {
      return 'Book title must be at least 2 characters long';
    }
    if (formData.title.trim().length > 200) {
      return 'Book title must be less than 200 characters';
    }

    // Validate author name
    if (formData.author.trim().length < 2) {
      return 'Author name must be at least 2 characters long';
    }
    if (formData.author.trim().length > 100) {
      return 'Author name must be less than 100 characters';
    }
    if (!/^[a-zA-Z\s\-.']+$/.test(formData.author.trim())) {
      return 'Author name can only contain letters, spaces, hyphens, and apostrophes';
    }

    // Validate ISBN - minimum 4 digits
    const cleanISBN = formData.isbn.trim().replace(/[-\s]/g, '');
    if (cleanISBN.length < 4) {
      return 'ISBN must be at least 4 digits';
    }

    // Validate year
    const year = parseInt(formData.year);
    const currentYear = new Date().getFullYear();
    
    if (isNaN(year)) {
      return 'Publication year must be a number';
    }
    if (year < 1000) {
      return 'Publication year must be 1000 or later';
    }
    if (year > currentYear + 1) {
      return `Publication year cannot be later than ${currentYear + 1}`;
    }

    return null; // No errors
  };

  /**
   * Handle form submission
   * Sends book data to backend API with comprehensive validation
   */
  const handleSubmit = async (e) => {
    e.preventDefault(); // Prevent default form submission behavior

    // Comprehensive form validation
    const validationError = validateForm();
    if (validationError) {
      setError(validationError);
      return;
    }

    setLoading(true);
    setError('');

    try {
      // Send POST request to backend API
      const response = await fetch('/api/books', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          title: formData.title.trim(),
          author: formData.author.trim(),
          isbn: formData.isbn.replace(/[-\s]/g, ''), // Clean ISBN
          year: parseInt(formData.year)
        })
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Success: clear form and show success message
        setSuccess('Book added successfully!');
        setFormData({
          title: '',
          author: '',
          isbn: '',
          year: ''
        });
        
        // Notify parent component to refresh book list
        if (onBookAdded) {
          onBookAdded();
        }

        // Clear success message after 3 seconds
        setTimeout(() => setSuccess(''), 3000);
      } else {
        // Display error message from backend
        setError(data.message || 'Failed to add book');
      }
    } catch (err) {
      // Handle network or other errors
      console.error('Error adding book:', err);
      setError('Failed to add book. Please check your connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="book-form-container">
      <h2>Add New Book</h2>
      
      {/* Display error message */}
      {error && <div className="alert alert-error">{error}</div>}
      
      {/* Display success message */}
      {success && <div className="alert alert-success">{success}</div>}

      <form onSubmit={handleSubmit} className="book-form">
        {/* Book Title Input */}
        <div className="form-group">
          <label htmlFor="title">Book Title *</label>
          <input
            type="text"
            id="title"
            name="title"
            value={formData.title}
            onChange={handleChange}
            placeholder="Enter book title"
            disabled={loading}
            maxLength="200"
            required
          />
        </div>

        {/* Author Name Input */}
        <div className="form-group">
          <label htmlFor="author">Author Name *</label>
          <input
            type="text"
            id="author"
            name="author"
            value={formData.author}
            onChange={handleChange}
            placeholder="Enter author name"
            disabled={loading}
            maxLength="100"
            required
          />
        </div>

        {/* ISBN Number Input */}
        <div className="form-group">
          <label htmlFor="isbn">ISBN Number *</label>
          <input
            type="text"
            id="isbn"
            name="isbn"
            value={formData.isbn}
            onChange={handleChange}
            placeholder="Enter ISBN (minimum 4 digits)"
            disabled={loading}
            minLength="4"
            required
          />
        </div>

        {/* Publication Year Input */}
        <div className="form-group">
          <label htmlFor="year">Publication Year *</label>
          <input
            type="number"
            id="year"
            name="year"
            value={formData.year}
            onChange={handleChange}
            placeholder="Enter publication year"
            min="1000"
            max={new Date().getFullYear() + 1}
            disabled={loading}
            required
          />
        </div>

        {/* Submit Button */}
        <button 
          type="submit" 
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? 'Adding...' : 'Add Book'}
        </button>
      </form>
    </div>
  );
};

export default BookForm;
