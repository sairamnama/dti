import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { CheckCircle, AlertCircle, Sparkles, History, ShoppingBag, User, Phone } from 'lucide-react';
import './Donor.css';

const Donor = ({ addDonation, donations }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [formData, setFormData] = useState({
    name: '',
    quantity: '',
    location: '',
    expiry: '',
    type: 'Veg',
    selfVolunteer: false
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.quantity || !formData.location) return;
    
    addDonation({
      ...formData,
      donorId: currentUser?.id,
      donorName: currentUser?.name || 'Anonymous',
      donorPhone: currentUser?.phone || 'N/A'
    });
    setFormData({ name: '', quantity: '', location: '', expiry: '', type: 'Veg', selfVolunteer: false });
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="donor-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Donate <span className="text-gradient">Freshness</span></h1>
        <p className="page-subtitle">Share your surplus food with a beautiful, 3D clay-styled experience that makes giving effortless.</p>
      </div>

      {/* Auto-filled User Info Banner */}
      {currentUser && (
        <div className="donor-info-banner clay-card">
          <div className="donor-info-item">
            <User size={18} />
            <span><strong>Donor:</strong> {currentUser.name}</span>
          </div>
          <div className="donor-info-item">
            <Phone size={18} />
            <span><strong>Contact:</strong> {currentUser.phone}</span>
          </div>
          <div className="donor-info-tag">✅ Auto-filled from your profile</div>
        </div>
      )}

      <div className="donor-content grid grid-cols-2">
        {/* Donation Form */}
        <div className="donation-form-card clay-card">
          <div className="form-header">
            <div className="form-icon"><Sparkles size={24} /></div>
            <h2>New Donation</h2>
          </div>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label">What are you donating?</label>
              <input 
                type="text" 
                name="name" 
                value={formData.name} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="e.g., 20 boxes of Veg Biryani" 
                required 
              />
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="form-group">
                <label className="form-label">Servings</label>
                <input 
                  type="text" 
                  name="quantity" 
                  value={formData.quantity} 
                  onChange={handleChange} 
                  className="form-input" 
                  placeholder="e.g., 20 people" 
                  required 
                />
              </div>

              <div className="form-group">
                <label className="form-label">Type</label>
                <select 
                  name="type" 
                  value={formData.type} 
                  onChange={handleChange} 
                  className="form-select"
                >
                  <option value="Veg">Vegetarian</option>
                  <option value="Non-Veg">Non-Veg</option>
                  <option value="Vegan">Vegan</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Pickup Location</label>
              <input 
                type="text" 
                name="location" 
                value={formData.location} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="e.g., Green Valley Restaurant" 
                required 
              />
            </div>

            <div className="form-group">
              <label className="form-label">Fresh for how long?</label>
              <input 
                type="text" 
                name="expiry" 
                value={formData.expiry} 
                onChange={handleChange} 
                className="form-input" 
                placeholder="e.g., 3 Hours" 
                required 
              />
            </div>

            {/* Self Volunteer Toggle */}
            <div 
              className={`self-volunteer-toggle ${formData.selfVolunteer ? 'active' : ''}`}
              onClick={() => setFormData(prev => ({ ...prev, selfVolunteer: !prev.selfVolunteer }))}
            >
              <div className="toggle-switch"></div>
              <div className="toggle-info">
                <h4>Deliver yourself? (Self-Volunteer)</h4>
                <p>Deliver directly to our hub for faster processing.</p>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full mt-2">
              <ShoppingBag size={20} /> Publish Donation
            </button>
          </form>
        </div>

        {/* Recent Activity */}
        <div className="previous-donations clay-card">
          <div className="form-header">
            <div className="form-icon bg-soft-blue"><History size={24} /></div>
            <h2>Recent Activity</h2>
          </div>
          <div className="donations-list">
            {donations.length === 0 ? (
              <p className="empty-msg">No donations yet. Start a movement!</p>
            ) : (
              donations.map(don => (
                <div key={don.id} className="donation-list-item clay-inset">
                  <div className="item-info">
                    <h4>{don.name}</h4>
                    <p>{don.quantity} • {don.location}</p>
                    {don.donorName && <p className="donor-tag">by {don.donorName}</p>}
                  </div>
                  <span className={`badge badge-${(don.foodBankStatus || don.status).toLowerCase()}`}>
                    {don.foodBankStatus || don.status}
                  </span>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donor;
