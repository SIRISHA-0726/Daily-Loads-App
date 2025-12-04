import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './styles/dlaboutsus.css';
import logoImage from './images/logo1.jpg';

const teamMembers = [
  { name: 'Chef Priya', role: 'Head Chef', status: 'Preparing Orders', online: true },
  { name: 'Ravi', role: 'Delivery Lead', status: 'On the Move', online: true },
  { name: 'Anjali', role: 'Customer Support', status: 'Online', online: true },
  { name: 'Suresh', role: 'Quality Control', status: 'Inspecting Meals', online: false }
];

const funFacts = [
  { label: 'Meals Delivered', start: 0, end: 12000 },
  { label: 'Happy Customers', start: 0, end: 3500 },
  { label: 'Dishes on Menu', start: 0, end: 45 }
];

const AboutUs = () => {
  const [facts, setFacts] = useState(funFacts.map(f => f.start));
  const [message, setMessage] = useState('Bringing fresh meals to your doorstep in real time!');
  const [clock, setClock] = useState(new Date());
  const [team, setTeam] = useState(teamMembers);

  const navigate = useNavigate(); // For back button

  // Animate counters
  useEffect(() => {
    const intervals = funFacts.map((fact, idx) => {
      return setInterval(() => {
        setFacts(prev => {
          const next = [...prev];
          if (next[idx] < fact.end) {
            next[idx] = Math.min(next[idx] + Math.ceil(fact.end / 100), fact.end);
          }
          return next;
        });
      }, 30 + idx * 20);
    });
    return () => intervals.forEach(clearInterval);
  }, []);

  // Dynamic message
  useEffect(() => {
    const messages = [
      'Bringing fresh meals to your doorstep in real time!',
      'Our team is live and ready to serve you!',
      'Track our kitchen and delivery status below.',
      'Order now and join our happy customers!'
    ];
    let i = 0;
    const interval = setInterval(() => {
      setMessage(messages[i % messages.length]);
      i++;
    }, 3500);
    return () => clearInterval(interval);
  }, []);

  // Real-time clock
  useEffect(() => {
    const timer = setInterval(() => setClock(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  // Simulate real-time team status changes
  useEffect(() => {
    const interval = setInterval(() => {
      setTeam(prev => prev.map(member => {
        if (Math.random() > 0.8) {
          return { ...member, online: !member.online };
        }
        return member;
      }));
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="about-page" style={{ position: 'relative' }}>
      {/* Back trendy button */}
      <button
        className="back-trendy-btn"
        onClick={() => navigate(-1)} // Navigate to previous page
        aria-label="Go Back"
      >
        &larr; Back
      </button>

      <img src={logoImage} alt="Cloud Kitchen Logo" className="alogo trendy-logo" />
      <div className="about-container">
        <div className="about-title">About Daily Loads Cloud Kitchen</div>
        <div className="about-text live-message">{message}</div>

        <div className="live-team-status">
          <h3>Meet Our Team (Live Status)</h3>
          <ul>
            {team.map((member, idx) => (
              <li key={idx} className="team-member">
                {member.online && <span className="online-badge" title="Online"></span>}
                <span className="member-name">{member.name}</span> - <span className="member-role">{member.role}</span>
                <span className="member-status">({member.status}{member.online ? ', Online' : ', Offline'})</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="about-fun-facts">
          {funFacts.map((fact, idx) => (
            <div className="fact-box" key={fact.label}>
              <div className="fact-number">{facts[idx]}</div>
              <div className="fact-label">{fact.label}</div>
            </div>
          ))}
        </div>

        <div className="contact-info">
          <span>Contact us: +1234567890</span>
          <br />
          <span style={{ fontWeight: 'normal', fontSize: '1rem' }}>
            Current Time: {clock.toLocaleTimeString()}
          </span>
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
