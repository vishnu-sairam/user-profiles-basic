import React from 'react';

const UserCard = ({ user }) => {
  const avatarUrl = `https://api.dicebear.com/7.x/avataaars/svg?seed=${user.username}`;
  
  return (
    <div className="user-card">
      <div className="card-content">
        <div className="user-avatar">
          <img src={avatarUrl} alt={user.name} />
        </div>
        <div className="user-info">
          <h3>{user.name}</h3>
          <p className="username">@{user.username.toLowerCase()}</p>
          
          <div className="details-grid">
            <div className="detail-item">
              <span className="label">Email:</span>
              <span className="value">{user.email}</span>
            </div>
            <div className="detail-item">
              <span className="label">Phone:</span>
              <span className="value">{user.phone}</span>
            </div>
            <div className="detail-item">
              <span className="label">Website:</span>
              <span className="value">{user.website}</span>
            </div>
            <div className="detail-item">
              <span className="label">Address:</span>
              <div className="value">
                <div>{user.address.street}, {user.address.suite}</div>
                <div>{user.address.city}, {user.address.zipcode}</div>
              </div>
            </div>
            <div className="detail-item">
              <span className="label">Company:</span>
              <div className="value">
                <div>{user.company.name}</div>
                <div className="catchphrase">"{user.company.catchPhrase}"</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserCard;
