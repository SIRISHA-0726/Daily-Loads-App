import React from 'react';
import { useNavigate } from 'react-router-dom';
import homepic from './images/homepic.jpg';
import './styles/dlhome.css';

const HomePage = () => {
  const navigate = useNavigate();

  return (
    <div className="home-page">
      {/* Back Button */}
      <button
        className="home-back-btn"
        aria-label="Go Home"
        onClick={() => navigate('/home')}
      >
        <span style={{ marginInlineEnd: 8 }}>&larr;</span> Home
      </button>

      {/* Category buttons at the top */}
      <div className="category-btn-bar">
        <button className="trendy-btn veg" onClick={() => window.location.href = '/dlveg.html'}>
          <span role="img" aria-label="leaf">🥦</span> VEG
        </button>
        <button className="trendy-btn non-veg" onClick={() => window.location.href = '/dlnonveg.html'}>
          <span role="img" aria-label="meat">🍗</span> NON-VEG
        </button>
        <button className="trendy-btn vegan" onClick={() => window.location.href = '/dlvegan.html'}>
          <span role="img" aria-label="plant">🌱</span> VEGAN
        </button>
      </div>

      {/* Curved image with overlay text */}
      <div className="curved-image">
        <img
          src={homepic}
          alt="A curved decorative illustration of various food items"
        />
        <div className="image-overlay-text">
          <h1>Welcome to DailyLoads!</h1>
          <p>Delicious food, delivered fresh. Choose your favorite category above!</p>
        </div>
      </div>
    </div>
  );
};

export default HomePage;
