import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const BookList = () => {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [genreFilter, setGenreFilter] = useState('');
  const [authorFilter, setAuthorFilter] = useState('');

  useEffect(() => {
    fetchBooks();
  }, [searchTerm, genreFilter, authorFilter]);

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const params = new URLSearchParams();
      if (searchTerm) params.append('search', searchTerm);
      if (genreFilter) params.append('genre', genreFilter);
      if (authorFilter) params.append('author', authorFilter);

      const response = await axios.get(`/api/books?${params}`);
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const getStatusColor = (availableCopies, totalCopies) => {
    if (availableCopies === 0) return '#dc3545';
    if (availableCopies < totalCopies / 2) return '#ffc107';
    return '#28a745';
  };

  const getStatusText = (availableCopies, totalCopies) => {
    if (availableCopies === 0) return 'Out of Stock';
    if (availableCopies < totalCopies / 2) return 'Limited';
    return 'Available';
  };

  if (loading) {
    return <div className="loading">Loading books...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Browse Books</h2>
        
        {/* Search and Filter Section */}
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
          gap: '15px',
          marginBottom: '20px'
        }}>
          <div className="form-group">
            <label>Search Books</label>
            <input
              type="text"
              className="form-control"
              placeholder="Search by title, author, or ISBN..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          
          <div className="form-group">
            <label>Filter by Genre</label>
            <select
              className="form-control"
              value={genreFilter}
              onChange={(e) => setGenreFilter(e.target.value)}
            >
              <option value="">All Genres</option>
              <option value="Fiction">Fiction</option>
              <option value="Non-Fiction">Non-Fiction</option>
              <option value="Science Fiction">Science Fiction</option>
              <option value="Mystery">Mystery</option>
              <option value="Romance">Romance</option>
              <option value="Biography">Biography</option>
              <option value="History">History</option>
              <option value="Technology">Technology</option>
              <option value="Self-Help">Self-Help</option>
            </select>
          </div>
          
          <div className="form-group">
            <label>Filter by Author</label>
            <input
              type="text"
              className="form-control"
              placeholder="Author name..."
              value={authorFilter}
              onChange={(e) => setAuthorFilter(e.target.value)}
            />
          </div>
        </div>

        {/* Results Count */}
        <p style={{ color: '#666', marginBottom: '20px' }}>
          {books.length} book{books.length !== 1 ? 's' : ''} found
        </p>
      </div>

      {/* Books Grid */}
      {books.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '40px' }}>
          <h3 style={{ color: '#666', marginBottom: '10px' }}>No books found</h3>
          <p style={{ color: '#999' }}>
            Try adjusting your search criteria or filters.
          </p>
        </div>
      ) : (
        <div className="book-grid">
          {books.map((book) => (
            <div key={book._id} className="book-card">
              <img
                src={book.imageUrl}
                alt={book.title}
                className="book-image"
                onError={(e) => {
                  e.target.src = 'https://via.placeholder.com/150x200?text=No+Image';
                }}
              />
              <div className="book-content">
                <h3 className="book-title">{book.title}</h3>
                <p className="book-author">by {book.author}</p>
                <div className="book-details">
                  <p><strong>Genre:</strong> {book.genre}</p>
                  <p><strong>Published:</strong> {book.publishedYear}</p>
                  <p><strong>ISBN:</strong> {book.isbn}</p>
                  <p style={{ 
                    color: getStatusColor(book.availableCopies, book.totalCopies),
                    fontWeight: 'bold'
                  }}>
                    {getStatusText(book.availableCopies, book.totalCopies)} 
                    ({book.availableCopies}/{book.totalCopies} copies)
                  </p>
                </div>
                <div className="book-actions">
                  <Link to={`/books/${book._id}`} className="btn btn-primary">
                    View Details
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BookList;
