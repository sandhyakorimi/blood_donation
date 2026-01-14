import React, { useEffect, useState } from 'react';
import axios from 'axios';

const AdminDashboard = () => {
  const [donors, setDonors] = useState([]);
  const [requests, setRequests] = useState([]);
  const [bloodStock, setBloodStock] = useState({
    'A+': 10, 'A-': 5, 'B+': 8, 'B-': 3, 'O+': 12, 'O-': 4, 'AB+': 6, 'AB-': 2
  });

  useEffect(() => {
    // TODO: Replace with API calls
    // axios.get('/api/admin/donors').then(res => setDonors(res.data));
    // axios.get('/api/admin/requests').then(res => setRequests(res.data));
  }, []);

  const handleRequestStatus = (id, status) => {
    // TODO: Call API to update status
    alert(`Request ${id} marked as ${status}`);
  };

  return (
    <div className="container">
      <h2>Admin Dashboard</h2>

      <h3>Blood Stock</h3>
      <div className="card" style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem' }}>
        {Object.keys(bloodStock).map(bg => (
          <div key={bg} className="card" style={{ flex: '1 1 120px', textAlign: 'center' }}>
            <h4>{bg}</h4>
            <p>{bloodStock[bg]} units</p>
          </div>
        ))}
      </div>

      <h3>Donors</h3>
      {donors.length === 0 ? <p>No donors yet.</p> : donors.map(d => (
        <div className="card" key={d._id}>
          <p>Name: {d.name}</p>
          <p>Blood Group: {d.bloodGroup}</p>
          <p>Location: {d.location}</p>
          <p>Availability: {d.availability ? 'Available' : 'Not Available'}</p>
        </div>
      ))}

      <h3>Blood Requests</h3>
      {requests.length === 0 ? <p>No requests yet.</p> : requests.map(req => (
        <div className="card" key={req._id}>
          <p>Recipient: {req.recipientName}</p>
          <p>Blood Group: {req.bloodGroup}</p>
          <p>Quantity: {req.quantity}</p>
          <p>Location: {req.location}</p>
          <p>Status: {req.status}</p>
          {req.status === 'pending' && (
            <div style={{ marginTop: '0.5rem' }}>
              <button onClick={() => handleRequestStatus(req._id, 'approved')}>Approve</button>
              <button style={{ marginLeft: '0.5rem' }} onClick={() => handleRequestStatus(req._id, 'rejected')}>Reject</button>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default AdminDashboard;