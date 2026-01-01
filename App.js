import React, { useState, useEffect } from 'react';
import BookForm from './components/BookForm';
import BookList from './components/BookList';
import BookSearch from './components/BookSearch';
import Login from './components/Login';
import './App.css';

/**
 * Main App Component
 * Smart Library Management System - Single Page Application
 * Manages the overall state and coordinates between BookForm and BookList components
 */
function App() {
  // State management using useState hook
  const [books, setBooks] = useState([]); // Array to store all books
  const [loading, setLoading] = useState(true); // Loading state for initial fetch
  const [error, setError] = useState(''); // Global error state
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Authentication state

  /**
   * Handle login
   */
  const handleLogin = (success) => {
    if (success) {
      setIsLoggedIn(true);
    }
  };

  /**
   * Handle logout
   */
  const handleLogout = () => {
    setIsLoggedIn(false);
  };

  /**
   * Fetch books from backend API
   * Called on component mount and after adding/deleting books
   */
  const fetchBooks = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await fetch('/api/books');
      const data = await response.json();

      if (response.ok && data.success) {
        setBooks(data.data); // Update books state with fetched data
      } else {
        setError(data.message || 'Failed to fetch books');
      }
    } catch (err) {
      console.error('Error fetching books:', err);
      setError('Failed to connect to server. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  /**
   * useEffect Hook
   * Fetch books when component mounts (on initial page load)
   */
  useEffect(() => {
    fetchBooks();
  }, []); // Empty dependency array means this runs once on mount

  /**
   * Handle book deletion
   * Sends DELETE request to backend and updates UI
   */
  const handleDeleteBook = async (bookId) => {
    try {
      const response = await fetch(`/api/books/${bookId}`, {
        method: 'DELETE'
      });

      const data = await response.json();

      if (response.ok && data.success) {
        // Update UI by removing deleted book from state
        setBooks(prevBooks => prevBooks.filter(book => book._id !== bookId));
      } else {
        alert(data.message || 'Failed to delete book');
      }
    } catch (err) {
      console.error('Error deleting book:', err);
      alert('Failed to delete book. Please try again.');
    }
  };

  /**
   * Handle book added event
   * Refreshes the book list after a new book is added
   */
  const handleBookAdded = () => {
    fetchBooks(); // Re-fetch books to get updated list
  };

  // Show login screen if not authenticated
  if (!isLoggedIn) {
    return <Login onLogin={handleLogin} />;
  }

  return (
    <div className="app">
      {/* Header */}
      <header className="app-header">
        <div className="container">
          <div className="header-content">
            <div className="header-left">
              <h1>Smart Library Management System</h1>
              <p>Manage your book collection efficiently</p>
            </div>
            <div className="header-right">
              <button onClick={handleLogout} className="btn btn-logout">
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="app-main">
        <div className="container">
          {/* Total Books Summary */}
          <div className="books-summary">
            <h2>📚 Total Books Available: {books.length}</h2>
          </div>

          {/* Global Error Message */}
          {error && (
            <div className="alert alert-error">
              {error}
              <button onClick={fetchBooks} className="retry-btn">
                Retry
              </button>
            </div>
          )}

          {/* Book Entry Form */}
          <BookForm onBookAdded={handleBookAdded} />

          {/* Book Search by ISBN */}
          <BookSearch onSearchResult={(result) => console.log('Search result:', result)} />

          {/* Book List Display */}
          <BookList 
            books={books} 
            onDelete={handleDeleteBook}
            loading={loading}
          />
        </div>
      </main>

      {/* Footer */}
      <footer className="app-footer">
        <div className="container">
          <p>&copy; 2026 Smart Library System. Built with MERN Stack.</p>
        </div>
      </footer>
    </div>
  );
}

export default App;
