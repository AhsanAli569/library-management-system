import React from 'react';
import './BookList.css';

/**
 * BookList Component
 * Displays the library collection in a tabular format
 * 
 * @param {Array} books - Array of book objects to display
 * @param {Function} onDelete - Callback function to handle book deletion
 * @param {Boolean} loading - Loading state indicator
 */
const BookList = ({ books, onDelete, loading }) => {
  
  /**
   * Handle delete button click
   * Confirms deletion and calls the parent component's delete handler
   */
  const handleDelete = async (bookId, bookTitle) => {
    // Confirm deletion with user
    if (window.confirm(`Are you sure you want to delete "${bookTitle}"?`)) {
      try {
        // Call parent's delete handler
        await onDelete(bookId);
      } catch (error) {
        console.error('Error deleting book:', error);
      }
    }
  };

  // Display loading state
  if (loading) {
    return (
      <div className="book-list-container">
        <h2>Library Collection</h2>
        <div className="loading">Loading books...</div>
      </div>
    );
  }

  // Display empty state if no books
  if (!books || books.length === 0) {
    return (
      <div className="book-list-container">
        <h2>Library Collection</h2>
        <div className="empty-state">
          <p>No books in the library yet.</p>
          <p>Add your first book using the form above!</p>
        </div>
      </div>
    );
  }

  return (
    <div className="book-list-container">
      <h2>Library Collection ({books.length} {books.length === 1 ? 'book' : 'books'})</h2>
      
      {/* Responsive table wrapper for horizontal scrolling on small screens */}
      <div className="table-wrapper">
        <table className="book-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Author</th>
              <th>ISBN</th>
              <th>Year</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {books.map((book) => (
              <tr key={book._id}>
                <td data-label="Title">{book.title}</td>
                <td data-label="Author">{book.author}</td>
                <td data-label="ISBN">{book.isbn}</td>
                <td data-label="Year">{book.year}</td>
                <td data-label="Actions">
                  <button
                    className="btn btn-delete"
                    onClick={() => handleDelete(book._id, book.title)}
                    title="Delete this book"
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default BookList;
