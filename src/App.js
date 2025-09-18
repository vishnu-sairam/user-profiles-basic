import React, { useState, useEffect } from 'react';
import UserCard from './UserCard';
import './App.css';

function App() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchUsers = async () => {
      try {
        // Simulate loading for demo purposes
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        if (!response.ok) {
          throw new Error('Failed to fetch users');
        }
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Loading spinner component with modern design
  const LoadingSpinner = () => (
    <div className="loading-container">
      <div className="loader"></div>
      <h4>Loading Users</h4>
      <p className="text-muted">Please wait...</p>
    </div>
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div className="app">
      <div className="app-header">
        <h1>USERS</h1>
      </div>
      
      <div className="user-grid">
        {loading ? (
          <div>Loading users...</div>
        ) : error ? (
          <div>Error loading users: {error}</div>
        ) : (
          users.map((user) => (
            <UserCard key={user.id} user={user} />
          ))
        )}
      </div>
    </div>
  );
}

export default App;
