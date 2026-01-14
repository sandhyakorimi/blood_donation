import React from 'react';
import { Link } from 'react-router-dom';
import ThemeToggle from './ThemeToggle.jsx'; // make sure file exists

const Navbar = () => {
  return (
    <nav style={{ backgroundColor: 'var(--primary-color)', padding: '1rem' }}>
      <div
        className="container"
        style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
      >
        <h1 style={{ color: 'var(--secondary-color)' }}>Blood Donation Portal</h1>
        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Home</Link>
          <Link to="/donor-dashboard" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Donor</Link>
          <Link to="/recipient-dashboard" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Recipient</Link>
          <Link to="/admin-dashboard" style={{ color: 'var(--secondary-color)', textDecoration: 'none' }}>Admin</Link>
          <ThemeToggle />
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
