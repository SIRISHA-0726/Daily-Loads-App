import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import Home from './components/Home';
import OtpGenerator from './components/OtpGenerator';

import DlHome from './components/dlhome'; 
import DlAboutUs from './components/dlaboutus'
import DlCart from './components/dlcart'
import DlProfile from './components/dlprofile'
import DlOrder from './components/dlorders'





import { Route, BrowserRouter as Router, Routes, Navigate } from 'react-router-dom';
import './App.css';
import React from 'react';

function App() {
  return (
    <div className="App">
      <Router>
        <Routes>
          <Route path="/" element={<Navigate to="/signin" />} />  {/* Redirect root path to /signin */}
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />  {/* Changed from /data to /signup */}
          <Route path="/otp-generator" element={<OtpGenerator />} />
          <Route path="/home" element={<Home />} />
          <Route path="/dlhome" element={<DlHome />} />
          <Route path="/dlaboutsus" element={<DlAboutUs />} />
          <Route path="/dlcart" element={<DlCart />} />
          <Route path="/dlprofile" element={<DlProfile />} />
          <Route path="/dlorders" element={<DlOrder />} />







        </Routes>
      </Router>
    </div>
  );
}

export default App;
