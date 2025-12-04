import React, { useState } from 'react';
import axios from 'axios';
import './styles/SignIn.css';
import logoImage from './images/logo1.jpg';
import { useNavigate } from 'react-router-dom';
import SignUp from './SignUp';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const SignIn = () => {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [error, setError] = useState('');
    const [isSignUp, setIsSignUp] = useState(false);

    const navigate = useNavigate();

    const toggleForms = () => {
        setIsSignUp(prev => !prev);
    };

    const handleSignIn = async (e) => {
        e.preventDefault();
        setError('');
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';
        try {
            await axios.post(`${apiUrl}/api/signin`, { username, password });
            toast.success('Sign In Successful! Redirecting...', { position: 'top-center', autoClose: 2000 });
            setTimeout(() => {
                navigate('/home');
            }, 2000);
        } catch (err) {
            // Handle specific error status codes
            if (err.response) {
                if (err.response.status === 404) {
                    setError('Invalid username or password. Please try again.');
                    toast.error('Invalid username or password.', { position: 'top-center' });
                } else if (err.response.status === 401) {
                    setError('Unauthorized access. Please check your credentials.');
                    toast.error('Unauthorized access.', { position: 'top-center' });
                } else if (err.response.status === 500) {
                    setError('Server error. Please try again later.');
                    toast.error('Server error.', { position: 'top-center' });
                } else {
                    setError('An unexpected error occurred. Please try again.');
                    toast.error('Unexpected error.', { position: 'top-center' });
                }
            } else if (err.request) {
                setError('No response from server. Please check your network connection.');
                toast.error('No response from server.', { position: 'top-center' });
            } else {
                setError('Error in request setup. Please try again.');
                toast.error('Error in request setup.', { position: 'top-center' });
            }
        }
    };

    return (
        <div className="container" role="main" aria-label="Sign In Container">
            <ToastContainer />
            <div className="logo-container">
                <img src={logoImage} alt="Logo" />
            </div>
            {isSignUp ? (
                <SignUp toggleForms={toggleForms} />
            ) : (
                <div id="sign-in-form">
                    <h2>Sign In</h2>
                    <form onSubmit={handleSignIn} aria-label="Sign In Form">
                        <div className="form-group">
                            <label htmlFor="signin-username">Username</label>
                            <input
                                type="text"
                                id="signin-username"
                                name="username"
                                placeholder="Enter your username"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                required
                                autoComplete="username"
                                aria-required="true"
                            />
                        </div>
                        <div className="form-group">
                            <label htmlFor="signin-password">Password</label>
                            <input
                                type="password"
                                id="signin-password"
                                name="password"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                                autoComplete="current-password"
                                aria-required="true"
                            />
                        </div>
                        <div className="form-group">
                            <button type="submit" aria-label="Sign In">Sign In</button>
                        </div>
                        <div className="toggle-link">
                            <button type="button" className="link-button" onClick={toggleForms} aria-label="Go to Sign Up">Sign Up</button>
                        </div>
                        {error && (
                            <div id="signin-error-message" style={{ color: 'red' }}>
                                {error} <button type="button" className="link-button" onClick={toggleForms}>Create an account</button>
                            </div>
                        )}
                    </form>
                </div>
            )}
        </div>
    );
};

export default SignIn;
