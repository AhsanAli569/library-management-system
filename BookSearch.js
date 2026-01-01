import React, { useState } from 'react';
import './BookSearch.css';

/**
 * BookSearch Component
 * A functional component for searching books by ISBN
 * 
 * @param {Function} onSearchResult - Callback function with search result
 */
const BookSearch = ({ onSearchResult }) => {
  // State management for search
  const [isbn, setIsbn] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [result, setResult] = useState(null);

  /**
   * Handle search submission
   * Searches for book by ISBN
   */
  const handleSearch = async (e) => {
    e.preventDefault();

    if (!isbn.trim()) {
      setError('Please enter an ISBN to search');
      return;
    }

    setLoading(true);
    setError('');
    setResult(null);

    try {
      const response = await fetch(`/api/books/search/${isbn.trim()}`);
      const data = await response.json();

      if (response.ok && data.success) {
        setResult(data.data);
        if (onSearchResult) {
          onSearchResult(data.data);
        }
      } else {
        setError(data.message || 'Book not found');
      }
    } catch (err) {
      console.error('Error searching book:', err);
      setError('Failed to search. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * Clear search results
   */
  const handleClear = () => {
    setIsbn('');
    setResult(null);
    setError('');
    if (onSearchResult) {
      onSearchResult(null);
    }
  };

  return (
    <div className="book-search-container">
      <h3>Search Book by ISBN</h3>
      
      <form onSubmit={handleSearch} className="search-form">
        <div className="search-input-group">
          <input
            type="text"
            value={isbn}
            onChange={(e) => setIsbn(e.target.value)}
            placeholder="Enter ISBN number to search"
            disabled={loading}
            className="search-input"
          />
          <button 
            type="submit" 
            className="btn btn-search"
            disabled={loading}
          >
            {loading ? 'Searching...' : 'Search'}
          </button>
          {(result || error) && (
            <button 
              type="button" 
              onClick={handleClear}
              className="btn btn-clear"
            >
              Clear
            </button>
          )}
        </div>
      </form>

      {/* Error Message */}
      {error && <div className="alert alert-error">{error}</div>}

      {/* Search Result */}
      {result && (
        <div className="search-result">
          <h4>Book Found:</h4>
          <div className="result-card">
            <p><strong>Title:</strong> {result.title}</p>
            <p><strong>Author:</strong> {result.author}</p>
            <p><strong>ISBN:</strong> {result.isbn}</p>
            <p><strong>Year:</strong> {result.year}</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default BookSearch;
