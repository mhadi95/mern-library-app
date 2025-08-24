import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';

const MyBorrowings = () => {
  const [borrowings, setBorrowings] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBorrowings();
  }, []);

  const fetchBorrowings = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/api/borrowings/my-borrowings');
      setBorrowings(response.data);
    } catch (error) {
      console.error('Error fetching borrowings:', error);
      toast.error('Failed to load borrowing history');
    } finally {
      setLoading(false);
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

  const isOverdue = (dueDate) => {
    return new Date(dueDate) < new Date();
  };

  if (loading) {
    return <div className="loading">Loading your borrowing history...</div>;
  }

  return (
    <div>
      <div className="card">
        <h2 style={{ marginBottom: '20px', color: '#2c3e50' }}>My Borrowing History</h2>
        
        {borrowings.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '40px' }}>
            <h3 style={{ color: '#666', marginBottom: '10px' }}>No borrowing history</h3>
            <p style={{ color: '#999', marginBottom: '20px' }}>
              You haven't borrowed any books yet.
            </p>
            <Link to="/books" className="btn btn-primary">
              Browse Books
            </Link>
          </div>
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
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Book</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Status</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Borrow Date</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Due Date</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Return Date</th>
                  <th style={{ padding: '12px', textAlign: 'left', borderBottom: '1px solid #dee2e6' }}>Actions</th>
                </tr>
              </thead>
              <tbody>
                {borrowings.map((borrowing) => (
                  <tr key={borrowing._id} style={{ borderBottom: '1px solid #dee2e6' }}>
                    <td style={{ padding: '12px' }}>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                        <img
                          src={borrowing.book.imageUrl}
                          alt={borrowing.book.title}
                          style={{
                            width: '50px',
                            height: '70px',
                            objectFit: 'cover',
                            borderRadius: '4px'
                          }}
                          onError={(e) => {
                            e.target.src = 'https://via.placeholder.com/50x70?text=No+Image';
                          }}
                        />
                        <div>
                          <div style={{ fontWeight: '600', color: '#333' }}>
                            {borrowing.book.title}
                          </div>
                          <div style={{ fontSize: '14px', color: '#666' }}>
                            by {borrowing.book.author}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td style={{ padding: '12px' }}>
                      {getStatusBadge(borrowing.status)}
                    </td>
                    <td style={{ padding: '12px', color: '#666' }}>
                      {formatDate(borrowing.borrowDate)}
                    </td>
                    <td style={{ padding: '12px' }}>
                      <span style={{ 
                        color: isOverdue(borrowing.dueDate) && 
                        (borrowing.status === 'approved' || borrowing.status === 'borrowed') 
                          ? '#dc3545' 
                          : '#666'
                      }}>
                        {formatDate(borrowing.dueDate)}
                        {isOverdue(borrowing.dueDate) && 
                         (borrowing.status === 'approved' || borrowing.status === 'borrowed') && (
                          <span style={{ 
                            color: '#dc3545', 
                            fontSize: '12px', 
                            marginLeft: '5px',
                            fontWeight: 'bold'
                          }}>
                            (OVERDUE)
                          </span>
                        )}
                      </span>
                    </td>
                    <td style={{ padding: '12px', color: '#666' }}>
                      {borrowing.returnDate ? formatDate(borrowing.returnDate) : '-'}
                    </td>
                    <td style={{ padding: '12px' }}>
                      {borrowing.status === 'pending' && (
                        <span style={{ color: '#666', fontSize: '14px' }}>
                          Awaiting approval
                        </span>
                      )}
                      {borrowing.status === 'rejected' && (
                        <span style={{ color: '#dc3545', fontSize: '14px' }}>
                          Request rejected
                        </span>
                      )}
                      {(borrowing.status === 'approved' || borrowing.status === 'borrowed') && (
                        <span style={{ color: '#28a745', fontSize: '14px' }}>
                          Contact admin to return
                        </span>
                      )}
                      {borrowing.status === 'returned' && (
                        <span style={{ color: '#28a745', fontSize: '14px' }}>
                          Returned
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
    </div>
  );
};

export default MyBorrowings;
