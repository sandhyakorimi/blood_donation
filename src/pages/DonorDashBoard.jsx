import React, { useEffect, useState } from 'react';
import axios from 'axios';

const DonorDashboard = () => {
  const [donor, setDonor] = useState({ name: 'John Doe', bloodGroup: 'B+', location: 'Hyderabad', availability: true });
  const [requests, setRequests] = useState([]);

  useEffect(() => {
    // TODO: Replace with actual API calls
    // axios.get('/api/donor/profile').then(res => setDonor(res.data));
    // axios.get('/api/donor/requests').then(res => setRequests(res.data));
  }, []);

  const toggleAvailability = () => setDonor({ ...donor, availability: !donor.availability });

  return (
    <div className="container">
      <h2>Donor Dashboard</h2>
      <div className="card">
        <h3>{donor.name}</h3>
        <p>Blood Group: {donor.bloodGroup}</p>
        <p>Location: {donor.location}</p>
        <p>Availability: {donor.availability ? 'Available' : 'Not Available'}</p>
        <button onClick={toggleAvailability}>Toggle Availability</button>
      </div>

      <h3>Blood Requests</h3>
      {requests.length === 0 ? <p>No requests yet.</p> : requests.map(req => (
        <div className="card" key={req._id}>
          <p>Recipient: {req.recipientName}</p>
          <p>Blood Group: {req.bloodGroup}</p>
          <p>Location: {req.location}</p>
          <p>Status: {req.status}</p>
        </div>
      ))}
    </div>
  );
};

export default DonorDashboard;
