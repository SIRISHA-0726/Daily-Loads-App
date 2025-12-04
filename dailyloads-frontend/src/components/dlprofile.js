import React, { useState, useEffect } from 'react';
import './styles/dlprofile.css';
import logoImage from './images/logo1.jpg';
import { FaUserEdit } from 'react-icons/fa';

const UserProfile = () => {
  const [userDetails, setUserDetails] = useState({
    name: '',
    address: '',
    contact: '',
    email: '',
  });

  const [isEditing, setIsEditing] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    // Function to populate user details from localStorage
    const storedDetails = JSON.parse(localStorage.getItem('userDetails'));
    if (storedDetails) {
      setUserDetails(storedDetails);
    }
  }, []);

  const toggleEdit = () => {
    setIsEditing(!isEditing);
  };

  const saveProfile = () => {
    // Save updated user details to localStorage
    localStorage.setItem('userDetails', JSON.stringify(userDetails));
    setFeedback('✅ Profile updated! Looking good.');
    setTimeout(() => setFeedback(""), 2500);
    toggleEdit(); // Switch back to read-only mode
  };

  const handleInputChange = (e) => {
    const { id, value } = e.target;
    setUserDetails((prevDetails) => ({
      ...prevDetails,
      [id]: value,
    }));
  };

  return (
    <>
      {feedback && (
        <div className="profile-feedback trendy-feedback" style={{ position: 'fixed', top: 24, left: '50%', transform: 'translateX(-50%)', borderRadius: 32, margin: 0, zIndex: 9999, minWidth: 220, maxWidth: '80vw', textAlign: 'center', paddingLeft: 32, paddingRight: 32 }}>
          <span role="img" aria-label="Success" style={{ fontSize: 22, marginRight: 10 }}>✔️</span> {feedback.replace(/^✅\s*/, '')}
        </div>
      )}
      <div className="profile-container trendy-profile-card">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: 18 }}>
          <img src={logoImage} alt="Company Logo" className='plogo' style={{ marginBottom: 0, width: 220, height: 70 }} />
        </div>
        <button
          className="back-btn-profile"
          style={{
            position: 'absolute',
            top: 100,
            left: 5,
            background: 'linear-gradient(90deg, #43e97b 0%, #38f9d7 100%)',
            color: '#fff',
            border: 'none',
            borderRadius: '50%',
            width: 40,
            height: 40,
            fontSize: 22,
            fontWeight: 700,
            boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
            cursor: 'pointer',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
          title="Back"
          onClick={() => window.location.href = '/home'}
        >
          &#8592;
        </button>
        <div className="profile-avatar">
          <FaUserEdit size={70} color="#111" />
        </div>
        <h2 className="profile-title">Profile Details</h2>
        <form className="profile-form" autoComplete="off" onSubmit={e => { e.preventDefault(); if (isEditing) saveProfile(); }}>
          <div className="floating-label-group">
            <input
              type="text"
              id="name"
              className="edit-input"
              value={userDetails.name}
              onChange={handleInputChange}
              readOnly={!isEditing}
              required
            />
            <label htmlFor="name" className={userDetails.name ? 'filled' : ''}>Name</label>
          </div>
          <div className="floating-label-group">
            <input
              type="text"
              id="address"
              className="edit-input"
              value={userDetails.address}
              onChange={handleInputChange}
              readOnly={!isEditing}
              required
            />
            <label htmlFor="address" className={userDetails.address ? 'filled' : ''}>Address</label>
          </div>
          <div className="floating-label-group">
            <input
              type="text"
              id="contact"
              className="edit-input"
              value={userDetails.contact}
              onChange={handleInputChange}
              readOnly={!isEditing}
              required
            />
            <label htmlFor="contact" className={userDetails.contact ? 'filled' : ''}>Contact</label>
          </div>
          <div className="floating-label-group">
            <input
              type="email"
              id="email"
              className="edit-input"
              value={userDetails.email}
              onChange={handleInputChange}
              readOnly={!isEditing}
              required
            />
            <label htmlFor="email" className={userDetails.email ? 'filled' : ''}>Email</label>
          </div>
          <div className="profile-btn-row">
            <button
              type="button"
              className={`edit-button trendy-btn ${isEditing ? 'cancel-btn' : ''}`}
              style={{ color: '#111', background: isEditing ? 'linear-gradient(90deg, #ff5858 0%, #f09819 100%)' : 'linear-gradient(90deg, #fff 0%, #fff 100%)', border: isEditing ? 'none' : '1.5px solid #43e97b' }}
              onClick={toggleEdit}
            >
              {isEditing ? 'Cancel' : 'Edit'}
            </button>
            {isEditing && (
              <button type="submit" className="save-button trendy-btn save-btn">Save</button>
            )}
          </div>
        </form>
      </div>
    </>
  );
};

export default UserProfile;
