import React from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
  return (
    <div className="container" style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h1>Welcome to the Blood Donation Portal</h1>
      <p>Find donors, request blood, and save lives.</p>
      <div style={{ marginTop: '2rem', display: 'flex', justifyContent: 'center', gap: '1rem' }}>
        <Link to="/login-register"><button>Login / Register</button></Link>
      </div>
    </div>
  );
};

export default LandingPage;