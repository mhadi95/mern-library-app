import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { toast } from 'react-toastify';

const AdminPanel = () => {
  const [activeTab, setActiveTab] = useState('borrowings');
  const [borrowings, setBorrowings] = useState([]);
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [newBook, setNewBook] = useState({
    title: '',
    author: '',
    isbn: '',
    genre: '',
    description: '',
    publishedYear: '',
    totalCopies: '1',
    imageUrl: ''
  });

  useEffect(() => {
    if (activeTab === 'borrowings') {
      fetchBorrowings();
    } else if (activeTab === 'books') {
      fetchBooks();
    }
  }, [activeTab]);

  const fetchBorrowings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/borrowings');
      setBorrowings(response.data);
    } catch (error) {
      console.error('Error fetching borrowings:', error);
      toast.error('Failed to load borrowing requests');
    } finally {
      setLoading(false);
    }
  };

  const fetchBooks = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/books');
      setBooks(response.data);
    } catch (error) {
      console.error('Error fetching books:', error);
      toast.error('Failed to load books');
    } finally {
      setLoading(false);
    }
  };

  const handleApproveBorrowing = async (borrowingId) => {
    try {
      await axios.put(`/api/borrowings/${borrowingId}/approve`);
      toast.success('Borrowing request approved!');
      fetchBorrowings();
    } catch (error) {
      console.error('Error approving borrowing:', error);
      toast.error(error.response?.data?.message || 'Failed to approve request');
    }
  };

  const handleRejectBorrowing = async (borrowingId) => {
    try {
      await axios.put(`/api/borrowings/${borrowingId}/reject`);
      toast.success('Borrowing request rejected!');
      fetchBorrowings();
    } catch (error) {
      console.error('Error rejecting borrowing:', error);
      toast.error(error.response?.data?.message || 'Failed to reject request');
    }
  };

  const handleReturnBook = async (borrowingId) => {
    try {
      await axios.put(`/api/borrowings/${borrowingId}/return`);
      toast.success('Book marked as returned!');
      fetchBorrowings();
    } catch (error) {
      console.error('Error returning book:', error);
      toast.error(error.response?.data?.message || 'Failed to return book');
    }
  };

  const handleAddBook = async (e) => {
    e.preventDefault();
    try {
      await axios.post('/api/books', newBook);
      toast.success('Book added successfully!');
      setNewBook({
        title: '',
        author: '',
        isbn: '',
        genre: '',
        description: '',
        publishedYear: '',
        totalCopies: '1',
        imageUrl: ''
      });
      fetchBooks();
    } catch (error) {
      console.error('Error adding book:', error);
      toast.error(error.response?.data?.message || 'Failed to add book');
    }
  };

  const handleDeleteBook = async (bookId) => {
    if (window.confirm('Are you sure you want to delete this book?')) {
      try {
        await axios.delete(`/api/books/${bookId}`);
        toast.success('Book deleted successfully!');
        fetchBooks();
      } catch (error) {
        console.error('Error deleting book:', error);
        toast.error('Failed to delete book');
      }
    }
  };

  const getStatusBadge = (status) => {
    const statusClasses = {
      pending: 'status-pending',
      approved: 'status-approved',
      borrowed: 'status-borrowed',
      returned: 'status-returned',
      rejected: 'status-rejected'
    };

    return (
      <span className={`status-badge ${statusClasses[status]}`}>
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </span>
    );
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  if (loading) {
    return <div className="loading">Loading admin panel...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>Admin Panel</h2>
        
        {/* Tab Navigation */}
        <div style={{ 
          display: 'flex', 
          borderBottom: '1px solid #dee2e6',
          marginBottom: '20px'
        }}>
          <button
            style={{
              padding: '10px 20px',
              border: 'none',
              background: activeTab === 'borrowings' ? '#007bff' : 'transparent',
              color: activeTab === 'borrowings' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'borrowings' ? '2px solid #007bff' : 'none'
            }}
            onClick={() => setActiveTab('borrowings')}
          >
            Borrowing Requests
          </button>
          <button
            style={{
              padding: '10px 20px',
              border: 'none',
              background: activeTab === 'books' ? '#007bff' : 'transparent',
              color: activeTab === 'books' ? 'white' : '#666',
              cursor: 'pointer',
              borderBottom: activeTab === 'books' ? '2px solid #007bff' : 'none'
            }}
            onClick={() => setActiveTab('books')}
          >
            Manage Books
          </button>
        </div>

        {/* Borrowing Requests Tab */}
        {activeTab === 'borrowings' && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Borrowing Requests</h3>
            {borrowings.length === 0 ? (
              <p style={{ textAlign: 'center', color: '#666' }}>No borrowing requests found.</p>
            ) : (
              <div style={{ overflowX: 'auto' }}>
                <table style={{ 
                  width: '100%', 
                  borderCollapse: 'collapse',
                  backgroundColor: 'white',
                  borderRadius: '8px',
                  overflow: 'hidden',
                  boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                }}>
                  <thead>
                    <tr style={{ backgroundColor: '#f8f9fa' }}>
                      <th style={{ padding: '12px', textAlign: 'left' }}>User</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Book</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Status</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Request Date</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Due Date</th>
                      <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {borrowings.map((borrowing) => (
                      <tr key={borrowing._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                        <td style={{ padding: '12px' }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{borrowing.user.name}</div>
                            <div style={{ fontSize: '14px', color: '#666' }}>{borrowing.user.email}</div>
                          </div>
                        </td>
                        <td style={{ padding: '12px' }}>
                          <div>
                            <div style={{ fontWeight: '600' }}>{borrowing.book.title}</div>
                            <div style={{ fontSize: '14px', color: '#666' }}>by {borrowing.book.author}</div>
                          </div>
                        </td>
                        <td style={{ padding: '12px' }}>
                          {getStatusBadge(borrowing.status)}
                        </td>
                        <td style={{ padding: '12px', color: '#666' }}>
                          {formatDate(borrowing.borrowDate)}
                        </td>
                        <td style={{ padding: '12px', color: '#666' }}>
                          {borrowing.dueDate ? formatDate(borrowing.dueDate) : '-'}
                        </td>
                        <td style={{ padding: '12px' }}>
                          {borrowing.status === 'pending' && (
                            <div style={{ display: 'flex', gap: '5px' }}>
                              <button
                                className="btn btn-success"
                                onClick={() => handleApproveBorrowing(borrowing._id)}
                                style={{ fontSize: '12px', padding: '5px 10px' }}
                              >
                                Approve
                              </button>
                              <button
                                className="btn btn-danger"
                                onClick={() => handleRejectBorrowing(borrowing._id)}
                                style={{ fontSize: '12px', padding: '5px 10px' }}
                              >
                                Reject
                              </button>
                            </div>
                          )}
                          {(borrowing.status === 'approved' || borrowing.status === 'borrowed') && (
                            <button
                              className="btn btn-primary"
                              onClick={() => handleReturnBook(borrowing._id)}
                              style={{ fontSize: '12px', padding: '5px 10px' }}
                            >
                              Mark as Returned
                            </button>
                          )}
                          {borrowing.status === 'returned' && (
                            <span style={{ color: '#28a745', fontSize: '14px' }}>
                              Returned
                            </span>
                          )}
                          {borrowing.status === 'rejected' && (
                            <span style={{ color: '#dc3545', fontSize: '14px' }}>
                              Rejected
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Manage Books Tab */}
        {activeTab === 'books' && (
          <div>
            <h3 style={{ marginBottom: '20px' }}>Manage Books</h3>
            
            {/* Add New Book Form */}
            <div className="card" style={{ marginBottom: '20px' }}>
              <h4 style={{ marginBottom: '15px' }}>Add New Book</h4>
              <form onSubmit={handleAddBook}>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }}>
                  <div className="form-group">
                    <label>Title</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newBook.title}
                      onChange={(e) => setNewBook({...newBook, title: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Author</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newBook.author}
                      onChange={(e) => setNewBook({...newBook, author: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>ISBN</label>
                    <input
                      type="text"
                      className="form-control"
                      value={newBook.isbn}
                      onChange={(e) => setNewBook({...newBook, isbn: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Genre</label>
                    <select
                      className="form-control"
                      value={newBook.genre}
                      onChange={(e) => setNewBook({...newBook, genre: e.target.value})}
                      required
                    >
                      <option value="">Select Genre</option>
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
                    <label>Published Year</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newBook.publishedYear}
                      onChange={(e) => setNewBook({...newBook, publishedYear: e.target.value})}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label>Total Copies</label>
                    <input
                      type="number"
                      className="form-control"
                      value={newBook.totalCopies}
                      onChange={(e) => setNewBook({...newBook, totalCopies: e.target.value})}
                      min="1"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label>Description</label>
                  <textarea
                    className="form-control"
                    value={newBook.description}
                    onChange={(e) => setNewBook({...newBook, description: e.target.value})}
                    rows="3"
                  />
                </div>
                <div className="form-group">
                  <label>Image URL</label>
                  <input
                    type="url"
                    className="form-control"
                    value={newBook.imageUrl}
                    onChange={(e) => setNewBook({...newBook, imageUrl: e.target.value})}
                    placeholder="https://example.com/image.jpg"
                  />
                </div>
                <button type="submit" className="btn btn-primary">
                  Add Book
                </button>
              </form>
            </div>

            {/* Books List */}
            <div>
              <h4 style={{ marginBottom: '15px' }}>All Books</h4>
              {books.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#666' }}>No books found.</p>
              ) : (
                <div style={{ overflowX: 'auto' }}>
                  <table style={{ 
                    width: '100%', 
                    borderCollapse: 'collapse',
                    backgroundColor: 'white',
                    borderRadius: '8px',
                    overflow: 'hidden',
                    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                  }}>
                    <thead>
                      <tr style={{ backgroundColor: '#f8f9fa' }}>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Title</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Author</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Genre</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Available</th>
                        <th style={{ padding: '12px', textAlign: 'left' }}>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {books.map((book) => (
                        <tr key={book._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                          <td style={{ padding: '12px' }}>
                            <div style={{ fontWeight: '600' }}>{book.title}</div>
                            <div style={{ fontSize: '14px', color: '#666' }}>ISBN: {book.isbn}</div>
                          </td>
                          <td style={{ padding: '12px' }}>{book.author}</td>
                          <td style={{ padding: '12px' }}>{book.genre}</td>
                          <td style={{ padding: '12px' }}>
                            <span style={{ 
                              color: book.availableCopies > 0 ? '#28a745' : '#dc3545',
                              fontWeight: 'bold'
                            }}>
                              {book.availableCopies}/{book.totalCopies}
                            </span>
                          </td>
                          <td style={{ padding: '12px' }}>
                            <button
                              className="btn btn-danger"
                              onClick={() => handleDeleteBook(book._id)}
                              style={{ fontSize: '12px', padding: '5px 10px' }}
                            >
                              Delete
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
