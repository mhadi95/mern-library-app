import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import axios from 'axios';
import { toast } from 'react-toastify';

const BookDetail = () => {
  const { id } = useParams();
  const { user } = useAuth();
  const navigate = useNavigate();
  
  const [book, setBook] = useState(null);
  const [loading, setLoading] = useState(true);
  const [borrowing, setBorrowing] = useState(false);

  useEffect(() => {
    fetchBook();
  }, [id]);

  const fetchBook = async () => {
    try {
      setLoading(true);
      const response = await axios.get(`/api/books/${id}`);
      setBook(response.data);
    } catch (error) {
      console.error('Error fetching book:', error);
      toast.error('Failed to load book details');
    } finally {
      setLoading(false);
    }
  };

  const handleBorrowRequest = async () => {
    if (!user) {
      toast.error('Please login to borrow books');
      navigate('/login');
      return;
    }

    try {
      setBorrowing(true);
      const response = await axios.post('/api/borrowings', {
        bookId: id
      });
      
      toast.success('Borrowing request submitted successfully!');
      fetchBook(); // Refresh book data
    } catch (error) {
      console.error('Error creating borrowing request:', error);
      toast.error(error.response?.data?.message || 'Failed to submit borrowing request');
    } finally {
      setBorrowing(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading book details...</div>;
  }

  if (!book) {
    return <div className="error">Book not found</div>;
  }

  const isAvailable = book.availableCopies > 0;

  return (
    <div>
      <div className="card">
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr', gap: '30px' }}>
          {/* Book Image */}
          <div>
            <img
              src={book.imageUrl}
              alt={book.title}
              style={{
                width: '100%',
                maxWidth: '300px',
                height: 'auto',
                borderRadius: '8px',
                boxShadow: '0 4px 8px rgba(0,0,0,0.1)'
              }}
              onError={(e) => {
                e.target.src = 'https://via.placeholder.com/300x400?text=No+Image';
              }}
            />
          </div>

          {/* Book Details */}
          <div>
            <h1 style={{ color: '#2c3e50', marginBottom: '10px' }}>{book.title}</h1>
            <h3 style={{ color: '#666', marginBottom: '20px' }}>by {book.author}</h3>
            
            <div style={{ marginBottom: '20px' }}>
              <p><strong>Genre:</strong> {book.genre}</p>
              <p><strong>Published Year:</strong> {book.publishedYear}</p>
              <p><strong>ISBN:</strong> {book.isbn}</p>
              <p><strong>Total Copies:</strong> {book.totalCopies}</p>
              <p><strong>Available Copies:</strong> {book.availableCopies}</p>
              <p style={{ 
                color: isAvailable ? '#28a745' : '#dc3545',
                fontWeight: 'bold',
                fontSize: '18px'
              }}>
                Status: {isAvailable ? 'Available' : 'Out of Stock'}
              </p>
            </div>

            {book.description && (
              <div style={{ marginBottom: '20px' }}>
                <h4>Description</h4>
                <p style={{ lineHeight: '1.6', color: '#666' }}>{book.description}</p>
              </div>
            )}

            {/* Borrowing Section */}
            {user && user.role !== 'admin' && (
              <div style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '20px',
                backgroundColor: '#f8f9fa'
              }}>
                <h4 style={{ marginBottom: '15px' }}>Borrow This Book</h4>
                


                <button
                  className={`btn ${isAvailable ? 'btn-success' : 'btn-secondary'}`}
                  onClick={handleBorrowRequest}
                  disabled={!isAvailable || borrowing}
                  style={{ marginTop: '10px' }}
                >
                  {borrowing ? 'Submitting Request...' : 
                   isAvailable ? 'Request to Borrow' : 'Not Available'}
                </button>

                {!isAvailable && (
                  <p style={{ color: '#666', fontSize: '14px', marginTop: '10px' }}>
                    This book is currently out of stock. Please check back later.
                  </p>
                )}
              </div>
            )}

            {/* Admin Message */}
            {user && user.role === 'admin' && (
              <div style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '20px',
                backgroundColor: '#f8f9fa',
                textAlign: 'center'
              }}>
                <p style={{ marginBottom: '15px', color: '#666' }}>
                  <strong>Admin Notice:</strong> As an administrator, you cannot borrow books. 
                  You can manage borrowing requests in the Admin Panel.
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate('/admin')}
                >
                  Go to Admin Panel
                </button>
              </div>
            )}

            {!user && (
              <div style={{ 
                border: '1px solid #ddd', 
                borderRadius: '8px', 
                padding: '20px',
                backgroundColor: '#f8f9fa',
                textAlign: 'center'
              }}>
                <p style={{ marginBottom: '15px', color: '#666' }}>
                  Please login to borrow this book
                </p>
                <button
                  className="btn btn-primary"
                  onClick={() => navigate('/login')}
                >
                  Login to Borrow
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Back Button */}
      <div style={{ marginTop: '20px' }}>
        <button
          className="btn btn-secondary"
          onClick={() => navigate('/books')}
        >
          ← Back to Books
        </button>
      </div>
    </div>
  );
};

export default BookDetail;
