import React, { useState } from 'react';
import './styles/Home.css';
import logoImage from './images/logo1.jpg';
import cartlogo from './images/cartlogo.jpg';
import homepic from './images/homepic2.jpg';
import { Link, useNavigate } from 'react-router-dom';
import { FaSun, FaMoon } from 'react-icons/fa';

const HomePage = () => {
    const navigate = useNavigate();
    const [darkMode, setDarkMode] = useState(true);
    const toggleMode = () => setDarkMode((prev) => !prev);
    React.useEffect(() => {
        document.body.classList.toggle('light-mode', !darkMode);
    }, [darkMode]);
    return (
        <div className={`homecontainer${darkMode ? '' : ' light'}`}> {/* Trendy container */}
            <button className="home-back-btn" onClick={() => navigate('/signin')} aria-label="Go Back">
                <span style={{marginRight:8}}>&larr;</span> Back
            </button>
            <div className="logo-bar">
                <div className="logo prominent-logo" style={{margin:'60px 32px 50px 32px',display:'flex',alignItems:'center',justifyContent:'center'}}>
                    <img src={logoImage} alt="DailyLoads Logo" style={{width:'500px',height:'auto'}} />
                </div>
                <button className="mode-btn" onClick={toggleMode} aria-label="Toggle Dark/Light Mode">
                    <span style={{color:'#ffe082',fontWeight:600,marginRight:8}}>Dark/Light</span>
                    {darkMode ? <FaSun size={18} /> : <FaMoon size={18} />}
                </button>
            </div>
            <div className="navbar">
                <Link to="/dlhome"><button>Home</button></Link>
                <Link to="/dlaboutsus"><button>About Us</button></Link>
                <Link to="/dlcart"><button><img src={cartlogo} alt="Cart Icon" style={{ height: '20px', marginRight: '8px' }} />Cart</button></Link>
                <Link to="/dlprofile"><button>Profile</button></Link>
                <Link to="/dlorders"><button>Orders</button></Link>
            </div>
            <div className="curved-image">
                <img src={homepic} alt="Decorative curved border" />
                <div className="curved-overlay">
                    <h1 className="trendy-title">Welcome to DailyLoads!</h1>
                    <p className="trendy-desc">Order your favorite meals, track your orders, and enjoy a seamless food experience.</p>
                </div>
            </div>
        </div>
    );
};

export default HomePage;
