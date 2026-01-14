import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RecipientDashboard = () => {
  const [requests, setRequests] = useState([]);
  const [formData, setFormData] = useState({
    recipientName: '',
    bloodGroup: '',
    quantity: 1,
    location: '',
  });

  useEffect(() => {
    // TODO: Replace with your backend API call
    // axios.get('/api/request/all').then(res => setRequests(res.data));
  }, []);

  const handleChange = e => setFormData({ ...formData, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    try {
      // TODO: Connect to backend
      // await axios.post('/api/request/create', formData);
      alert('Request submitted successfully!');
      setFormData({ recipientName: '', bloodGroup: '', quantity: 1, location: '' });
    } catch (err) {
      alert('Error submitting request');
    }
  };

  return (
    <div className="container">
      <h2>Recipient Dashboard</h2>

      <div className="card">
        <h3>Create Blood Request</h3>
        <form onSubmit={handleSubmit}>
          <input type="text" name="recipientName" placeholder="Recipient Name" value={formData.recipientName} onChange={handleChange} required />
          <input type="text" name="bloodGroup" placeholder="Blood Group (e.g., A+)" value={formData.bloodGroup} onChange={handleChange} required />
          <input type="number" name="quantity" placeholder="Units" value={formData.quantity} onChange={handleChange} required min="1" />
          <input type="text" name="location" placeholder="Location" value={formData.location} onChange={handleChange} required />
          <button type="submit">Submit Request</button>
        </form>
      </div>

      <h3>My Requests</h3>
      {requests.length === 0 ? <p>No requests yet.</p> : requests.map(req => (
        <div className="card" key={req._id}>
          <p>Blood Group: {req.bloodGroup}</p>
          <p>Quantity: {req.quantity}</p>
          <p>Location: {req.location}</p>
          <p>Status: {req.status}</p>
        </div>
      ))}
    </div>
  );
};

export default RecipientDashboard;
