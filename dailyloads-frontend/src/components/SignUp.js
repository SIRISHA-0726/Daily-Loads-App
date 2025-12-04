import React, { useState } from 'react';
import axios from 'axios';
import './styles/SignUp.css';
import OtpGenerator from './OtpGenerator';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';


const SignUp = ({ toggleForms }) => {

    const navigate = useNavigate(); // Initialize useNavigate


    const [values, setValues] = useState({
        email: '',
        username: '',
        password: '',
        phonenumber: '', // Ensure this is updated correctly
    });

    // Handle input change
    const handleChange = (e) => {
        setValues({
            ...values,
            [e.target.name]: e.target.value
        });
    };

    const [isOtpPage] = useState(false);


    const handleSubmit = async (e) => {
        e.preventDefault();
        const apiUrl = process.env.REACT_APP_API_URL || 'http://localhost:3001';
        try {
            await axios.post(`${apiUrl}/api/signup`, values);
            toast.success('Registration Successful!', { position: 'top-center', autoClose: 2000 });
            setTimeout(() => {
                if (toggleForms) toggleForms();
            }, 2000);
        } catch (err) {
            console.error(err);
            toast.error('Registration Failed. Please try again.', { position: 'top-center' });
        }
    };

    const handleOtpClick = () => {
        const otp = Math.floor(1000 + Math.random() * 9000);
        toast.info(`Your OTP is: ${otp}`, { position: 'top-center', autoClose: 4000 });
        sessionStorage.setItem('otp', otp.toString());
        setTimeout(() => {
            navigate('/otp-generator');
        }, 2000);
    };


    return (
        <div id="sign-up-form" role="main" aria-label="Sign Up Container">
            <ToastContainer />
            <h2>Sign Up</h2>
            <form onSubmit={handleSubmit} aria-label="Sign Up Form">
                <div className="form-group">
                    <label htmlFor="signup-email">Email</label>
                    <input
                        type="email"
                        id="signup-email"
                        name="email"
                        placeholder="Enter your email"
                        required
                        onChange={handleChange}
                        autoComplete="email"
                        aria-required="true"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="signup-username">Username</label>
                    <input
                        type="text"
                        id="signup-username"
                        name="username"
                        placeholder="Enter your username"
                        required
                        onChange={handleChange}
                        autoComplete="username"
                        aria-required="true"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="signup-password">Password</label>
                    <input
                        type="password"
                        id="signup-password"
                        name="password"
                        placeholder="Enter your password"
                        required
                        onChange={handleChange}
                        autoComplete="new-password"
                        aria-required="true"
                    />
                </div>
                <div className="form-group">
                    <label htmlFor="signup-phonenumber">Phonenumber</label>
                    <input
                        type="tel"
                        id="signup-phonenumber"
                        name="phonenumber"
                        placeholder="Enter your phonenumber"
                        required
                        onChange={handleChange}
                        autoComplete="tel"
                        aria-required="true"
                    />
                </div>
                <div className="form-group">
                    <button type="submit" aria-label="Sign Up">Sign Up</button>
                </div>
                <div className="form-group">
                    <button
                        type="button"
                        onClick={handleOtpClick}
                        aria-label="Click For OTP"
                    >
                        Click For OTP
                    </button>
                </div>
                <div className="toggle-link">
                    <button
                        type="button"
                        onClick={toggleForms}
                        aria-label="Already have an account? Sign In"
                    >
                        Already have an account? Sign In
                    </button>
                </div>
            </form>

            {isOtpPage && <OtpGenerator phoneNumber={values.phonenumber} />}
        </div>
    );
};

export default SignUp;
