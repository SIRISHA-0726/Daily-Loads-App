import React, { useState, useEffect, useRef } from "react";
import './styles/OtpGenerator.css';
import { useNavigate } from 'react-router-dom';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const OtpGeneration = () => {
  const [otpValues, setOtpValues] = useState(["", "", "", ""]);
  const [isButtonActive, setIsButtonActive] = useState(false);
  const [timeLeft, setTimeLeft] = useState(15);
  const [isResendDisabled, setIsResendDisabled] = useState(false);
  const inputRefs = useRef([]);
  const navigate = useNavigate();

  // Function to handle input change
  const handleChange = (e, index) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    if (value.length > 1) return;

    const newOtpValues = [...otpValues];
    newOtpValues[index] = value;
    setOtpValues(newOtpValues);

    // If input is not empty, focus the next input
    if (value && index < 3) {
      inputRefs.current[index + 1].removeAttribute("disabled");
      inputRefs.current[index + 1].focus();
    }

    // If the last input is filled, activate the button
    setIsButtonActive(newOtpValues.every(val => val.trim() !== ""));
  };

  // Function to clear all input fields
  const clearInputFields = () => {
    setOtpValues(["", "", "", ""]);
    setTimeout(() => {
      inputRefs.current[0].focus();
    }, 100);
    setIsButtonActive(false);
  };

  // Timer function for the resend button
  useEffect(() => {
    if (timeLeft === 0) {
      setIsResendDisabled(false);
      return;
    }
    const intervalId = setInterval(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);
    return () => clearInterval(intervalId);
  }, [timeLeft]);

  const handleResendClick = () => {
    setTimeLeft(15);
    setIsResendDisabled(true);
    clearInputFields();
    // Generate and show new OTP
    const otp = Math.floor(1000 + Math.random() * 9000);
    sessionStorage.setItem('otp', otp.toString());
    toast.info(`Your new OTP is: ${otp}`, { position: 'top-center', autoClose: 4000 });
  };


  // Function to handle OTP verification
  const handleSubmit = () => {
    const otp = otpValues.join("");
    if (otp.length === 4) {
      verifyOtp();
    } else {
      toast.warn("Please enter the complete OTP.", { position: 'top-center' });
    }
  };

  // Function to verify OTP (mock)
  const verifyOtp = () => {
    const storedOtp = sessionStorage.getItem('otp');
    const userInput = otpValues.join("");
    if (storedOtp === userInput) {
      toast.success('OTP verified successfully!', { position: 'top-center', autoClose: 2000 });
      setTimeout(() => {
        navigate(-1);
      }, 2000);
    } else {
      toast.error('Please enter the correct OTP.', { position: 'top-center' });
      clearInputFields();
    }
  };

  // Set initial focus on the first input when the component loads
  useEffect(() => {
    inputRefs.current[0].focus();
  }, []);

  return (
    <div className="otp-container" role="main" aria-label="OTP Generator">
      <ToastContainer />
      <header>
        <i className="bx bxs-check-shield"></i>
      </header>
      <h4>Enter OTP Code:</h4>
      <form onSubmit={e => e.preventDefault()} id="otp-form" aria-label="OTP Form">
        <div className="input-field">
          {otpValues.map((val, index) => (
            <input
              key={index}
              ref={el => (inputRefs.current[index] = el)}
              type="text"
              inputMode="numeric"
              pattern="[0-9]*"
              maxLength={1}
              value={val}
              onChange={(e) => handleChange(e, index)}
              disabled={index !== 0 && otpValues[index - 1] === ""}
              aria-label={`OTP digit ${index + 1}`}
            />
          ))}
        </div>
        <button
          type="button"
          className={isButtonActive ? "active" : ""}
          onClick={handleSubmit}
          disabled={!isButtonActive}
          aria-label="Verify OTP"
        >
          Verify OTP
        </button>
        <div id="resend">
          Didn't receive OTP?
          <button
            id="resend-btn"
            type="button"
            onClick={handleResendClick}
            disabled={isResendDisabled}
            aria-label="Resend OTP"
          >
            Click to Resend
          </button>
          {isResendDisabled && <span className="time">{timeLeft}</span>}
        </div>
      </form>
    </div>
  );
};

export default OtpGeneration;
