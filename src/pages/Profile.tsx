import React from 'react';
import { useAuthStore } from '../store/authStore';
import './Profile.css';

export default function Profile() {
  const { user } = useAuthStore();

  if (!user) {
    return <div className="loading">Loading profile...</div>;
  }

  return (
    <div className="profile-page">
      <div className="profile-header">
        <div className="profile-avatar">
          {user.name.charAt(0).toUpperCase()}
        </div>
        <div className="profile-info">
          <h1>{user.name}</h1>
          <p className="profile-email">{user.email}</p>
          <span className={`profile-role profile-role-${user.role}`}>
            {user.role}
          </span>
        </div>
      </div>

      <div className="profile-details">
        <div className="detail-section">
          <h2>Account Information</h2>
          <div className="detail-item">
            <span className="detail-label">Email</span>
            <span className="detail-value">{user.email}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Role</span>
            <span className="detail-value">{user.role}</span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Member Since</span>
            <span className="detail-value">
              {new Date(user.createdAt).toLocaleDateString()}
            </span>
          </div>
          <div className="detail-item">
            <span className="detail-label">Last Active</span>
            <span className="detail-value">
              {new Date(user.lastActiveAt).toLocaleDateString()}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}

