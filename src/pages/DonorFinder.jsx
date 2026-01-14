import React, { useState, useEffect } from 'react';
import axios from 'axios';

const DonorFinder = () => {
  const [bloodGroup, setBloodGroup] = useState('');
  const [location, setLocation] = useState('');
  const [donors, setDonors] = useState([]);

  const handleSearch = async () => {
    try {
      // TODO: Replace with actual API call
      // const res = await axios.get(`/api/donor/search?bloodGroup=${bloodGroup}&location=${location}`);
      // setDonors(res.data);
      alert('Search clicked! Connect to API.');
    } catch (err) {
      alert('Error fetching donors');
    }
  };

  return (
    <div className="container">
      <h2>Find a Donor</h2>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        <input type="text" placeholder="Blood Group" value={bloodGroup} onChange={e => setBloodGroup(e.target.value)} />
        <input type="text" placeholder="Location" value={location} onChange={e => setLocation(e.target.value)} />
        <button onClick={handleSearch}>Search</button>
      </div>

      <h3>Results</h3>
      {donors.length === 0 ? <p>No donors found.</p> : donors.map(d => (
        <div className="card" key={d._id}>
          <p>Name: {d.name}</p>
          <p>Blood Group: {d.bloodGroup}</p>
          <p>Location: {d.location}</p>
          <p>Availability: {d.availability ? 'Available' : 'Not Available'}</p>
        </div>
      ))}
    </div>
  );
};

export default DonorFinder;
