import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const { user } = useAuth();

  return (
    <div className="card">
      <h1 style={{ textAlign: 'center', marginBottom: '30px', color: '#2c3e50' }}>
        Welcome to Library Management System
      </h1>
      
      <div style={{ textAlign: 'center', marginBottom: '40px' }}>
        <p style={{ fontSize: '18px', color: '#666', marginBottom: '20px' }}>
          Discover thousands of books, manage your borrowing history, and explore our vast collection.
        </p>
        
        {user ? (
          <div>
            <p style={{ fontSize: '16px', color: '#28a745', marginBottom: '20px' }}>
              Welcome back, {user.name}! 👋
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              {user.role !== 'admin' && (
                <Link to="/books" className="btn btn-primary">
                  Browse Books
                </Link>
              )}
              {user.role === 'admin' && (
                <Link to="/admin" className="btn btn-primary">
                  Admin Panel
                </Link>
              )}
              {user.role !== 'admin' && (
                <Link to="/my-borrowings" className="btn btn-success">
                  My Borrowings
                </Link>
              )}
              <Link to="/profile" className="btn btn-secondary">
                My Profile
              </Link>
            </div>
          </div>
        ) : (
          <div>
            <p style={{ fontSize: '16px', color: '#666', marginBottom: '20px' }}>
              Please login or register to start borrowing books.
            </p>
            <div style={{ display: 'flex', gap: '15px', justifyContent: 'center', flexWrap: 'wrap' }}>
              <Link to="/login" className="btn btn-success">
                Login
              </Link>
              <Link to="/register" className="btn btn-secondary">
                Register
              </Link>
            </div>
          </div>
        )}
      </div>

      <div style={{ 
        display: 'grid', 
        gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', 
        gap: '20px',
        marginTop: '40px'
      }}>
        <div className="card" style={{ textAlign: 'center', padding: '30px' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>📚 Browse Books</h3>
          <p style={{ color: '#666' }}>
            Explore our extensive collection of books across various genres and authors.
          </p>
        </div>
        
        <div className="card" style={{ textAlign: 'center', padding: '30px' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>📖 Borrow Books</h3>
          <p style={{ color: '#666' }}>
            Request to borrow books and track your borrowing history easily.
          </p>
        </div>
        
        <div className="card" style={{ textAlign: 'center', padding: '30px' }}>
          <h3 style={{ color: '#2c3e50', marginBottom: '15px' }}>🔄 Return Books</h3>
          <p style={{ color: '#666' }}>
            Return books on time and manage your account efficiently.
          </p>
        </div>
      </div>
    </div>
  );
};

export default Home;
