import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Mail, Phone, Clock, Send, ShieldCheck, Heart, Globe, Award, Zap, Users, Plus, Trash2, UserCheck, ShoppingBag, ShoppingCart } from 'lucide-react';
import './Volunteer.css';

const Volunteer = ({ showToast, volunteers = [], addVolunteer, donations = [], requests = [] }) => {
  const navigate = useNavigate();
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    availability: 'Weekends'
  });

  // Derived state for self-volunteers
  const donorSelfVolunteers = donations
    .filter(d => d.selfVolunteer)
    .map(d => ({
      id: `sv-d-${d.id}`,
      name: d.donorName,
      phone: d.donorPhone,
      task: `Delivering: ${d.name}`,
      source: 'Donor',
      status: 'Active'
    }));

  const receiverSelfVolunteers = requests
    .filter(r => r.selfVolunteer)
    .map(r => ({
      id: `sv-r-${r.id}`,
      name: r.receiverName,
      phone: r.receiverPhone,
      task: 'Collecting from Hub',
      source: 'Receiver',
      status: 'In Transit'
    }));

  const selfVolunteers = [...donorSelfVolunteers, ...receiverSelfVolunteers];
  const permanentVolunteers = volunteers.filter(v => v.type === 'Permanent' || !v.type);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.phone) {
      showToast("Please fill all fields", "error");
      return;
    }
    addVolunteer(formData);
    setFormData({ name: '', phone: '', availability: 'Weekends' });
    setShowForm(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="volunteer-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Hero <span className="text-gradient">Management</span></h1>
        <p className="page-subtitle">Managing our dual-tier volunteer network: Dedicated permanent members and active community self-volunteers.</p>
      </div>

      {/* Stats */}
      <div className="v-stats grid grid-cols-4 mb-4">
        <div className="v-stat-card clay-card">
          <div className="v-stat-icon bg-soft-blue"><Users size={24} /></div>
          <h3>{permanentVolunteers.length}</h3>
          <p>Permanent Members</p>
        </div>
        <div className="v-stat-card clay-card">
          <div className="v-stat-icon bg-soft-green"><UserCheck size={24} /></div>
          <h3>{selfVolunteers.length}</h3>
          <p>Self Volunteers</p>
        </div>
        <div className="v-stat-card clay-card">
          <div className="v-stat-icon bg-soft-purple"><Zap size={24} /></div>
          <h3>{volunteers.filter(v => v.status === 'Active').length + selfVolunteers.length}</h3>
          <p>Active Tasks</p>
        </div>
        <div className="v-stat-card clay-card">
          <div className="v-stat-icon bg-soft-red"><Award size={24} /></div>
          <h3>98%</h3>
          <p>Success Rate</p>
        </div>
      </div>

      {/* Main Stack: Permanent vs Self */}
      <div className="flex flex-col" style={{ gap: '40px', marginTop: '32px' }}>

        {/* Permanent Volunteers Section */}
        <div className="v-section">
          <div className="section-header flex justify-between items-center" style={{ marginBottom: '32px' }}>
            <div className="flex items-center gap-3">
              <ShieldCheck className="text-primary" size={28} />
              <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Permanent Network</h2>
            </div>
            <button className="btn btn-primary" style={{ padding: '8px 20px', fontSize: '0.9rem', fontWeight: '600', opacity: '0.9', borderRadius: '8px' }} onClick={() => setShowForm(!showForm)}>
              <Plus size={16} style={{ display: 'inline', marginRight: '4px' }} /> {showForm ? 'Close' : 'Add New'}
            </button>
          </div>

          {showForm && (
            <div className="add-volunteer-form clay-card mb-6 animate-fade-in">
              <h3>Register Official Volunteer</h3>
              <form onSubmit={handleSubmit} className="v-form">
                <div className="form-group mb-4">
                  <label className="form-label">Full Name</label>
                  <input type="text" name="name" value={formData.name} onChange={handleChange} className="form-input" required />
                </div>
                <div className="form-group mb-4">
                  <label className="form-label">Phone</label>
                  <input type="tel" name="phone" value={formData.phone} onChange={handleChange} className="form-input" required />
                </div>
                <button type="submit" className="btn btn-success w-full">Join Fleet</button>
              </form>
            </div>
          )}

          <div className="vol-list-container clay-card">
            {permanentVolunteers.length === 0 ? (
              <div className="empty-state p-8"><p>No permanent volunteers registered.</p></div>
            ) : (
              <div className="vol-scroll-area">
                {permanentVolunteers.map(v => (
                  <div key={v.id} className="vol-item-row clay-inset">
                    <div className="vol-avatar-mini">{v.name.charAt(0)}</div>
                    <div className="vol-details">
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{v.name}</h4>
                      <p style={{ fontSize: '0.85rem', color: '#64748b' }}>{v.availability} • {v.phone}</p>
                    </div>
                    <span className={`badge badge-${(v.status || 'Active').toLowerCase()} vol-status-badge`}>{v.status || 'ACTIVE'}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Self Volunteers Section */}
        <div className="v-section" style={{ marginTop: '20px' }}>
          <div className="section-header flex items-center gap-3" style={{ marginBottom: '32px' }}>
            <Zap className="text-warning" size={28} />
            <h2 style={{ fontSize: '1.5rem', fontWeight: '800' }}>Active Self-Volunteers</h2>
          </div>

          <div className="vol-list-container clay-card" style={{ backgroundColor: '#f0fdf4', padding: '20px', borderRadius: '18px' }}>
            {selfVolunteers.length === 0 ? (
              <div className="empty-state p-8"><p>No community members are currently self-volunteering.</p></div>
            ) : (
              <div className="vol-scroll-area">
                {selfVolunteers.map(v => (
                  <div key={v.id} className="vol-item-row clay-inset bg-white">
                    <div className="vol-avatar-mini bg-soft-green" style={{ color: '#059669' }}>
                      {v.source === 'Donor' ? <ShoppingBag size={18} /> : <ShoppingCart size={18} />}
                    </div>
                    <div className="vol-details">
                      <h4 style={{ fontSize: '1.05rem', fontWeight: '700' }}>{v.name} <span className="badge badge-self-volunteer text-xs ml-2" style={{ padding: '2px 8px', borderRadius: '12px', background: '#dcfce7', color: '#166534' }}>{v.source}</span></h4>
                      <p className="text-primary" style={{ fontWeight: '600' }}>{v.task}</p>
                    </div>
                    <span className="badge badge-pending vol-status-badge">{v.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
          {/* Note section removed */}
        </div>

      </div>

      {/* Info Grid */}
      <div className="volunteer-bento-grid mt-8">
        <div className="bento-card clay-card bg-soft-blue">
          <Globe size={28} />
          <h4>Global Standards</h4>
          <p>Verified logistics across multiple community hubs.</p>
        </div>
        <div className="bento-card clay-card bg-soft-purple">
          <Award size={28} />
          <h4>Certified Training</h4>
          <p>Permanent members undergo advanced food safety certification.</p>
        </div>
        <div className="bento-card clay-card bg-soft-red">
          <Heart size={28} />
          <h4>Community Core</h4>
          <p>98% rating on community dispatch and retrieval.</p>
        </div>
      </div>
    </div>
  );
};

export default Volunteer;
