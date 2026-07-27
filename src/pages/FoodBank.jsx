import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Check, X, Truck, PackageCheck, Users, TrendingUp, Inbox, MapPin, Calendar, ShoppingCart, ShieldCheck, Clock } from 'lucide-react';
import './FoodBank.css';

const FoodBank = ({ donations, requests, volunteers, verifyFood }) => {
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  // Stats
  const pendingVerification = donations.filter(d => d.foodBankStatus === 'Pending');
  const pendingRequests = requests.filter(r => r.status === 'Pending');
  const deliveredRequests = requests.filter(r => r.status === 'Delivered');

  return (
    <div className="foodbank-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Hub <span className="text-gradient">Manager</span></h1>
        <p className="page-subtitle">Welcome back, {currentUser?.name || 'Admin'}. Centralized control for food safety and community distribution.</p>
      </div>

      {/* Admin Info Card */}
      <div className="admin-info-card clay-card mb-4">
        <div className="admin-info-left">
          <div className="admin-avatar">{currentUser?.name?.charAt(0) || 'A'}</div>
          <div>
            <h3>{currentUser?.name || 'Admin'}</h3>
            <p>{currentUser?.email || 'admin@zerowaste.com'}</p>
          </div>
        </div>
        <div className="admin-info-right flex gap-2">
          <span className="badge badge-admin">🛡️ Hub Admin</span>
          <span className="badge badge-success">Online</span>
        </div>
      </div>

      <div className="dashboard-stats grid grid-cols-4 mb-4">
        <div className="stat-card clay-card">
          <div className="stat-icon-bg shadow-blue"><ShieldCheck size={28} /></div>
          <div className="stat-info">
            <h3>{pendingVerification.length}</h3>
            <p>Verification Queue</p>
          </div>
          <div className="stat-trend text-blue"><TrendingUp size={16} /> Needs Action</div>
        </div>
        <div className="stat-card clay-card">
          <div className="stat-icon-bg shadow-yellow"><ShoppingCart size={28} /></div>
          <div className="stat-info">
            <h3>{pendingRequests.length}</h3>
            <p>Pending Requests</p>
          </div>
          <div className="stat-trend text-yellow"><TrendingUp size={16} /> From Community</div>
        </div>
        <div className="stat-card clay-card">
          <div className="stat-icon-bg shadow-green"><Truck size={28} /></div>
          <div className="stat-info">
            <h3>{deliveredRequests.length}</h3>
            <p>Meals Delivered</p>
          </div>
          <div className="stat-trend text-green"><TrendingUp size={16} /> Total Help</div>
        </div>
        <div className="stat-card clay-card">
          <div className="stat-icon-bg shadow-purple"><Users size={28} /></div>
          <div className="stat-info">
            <h3>{volunteers?.length || 0}</h3>
            <p>Network Volunteers</p>
          </div>
          <button 
            className="btn-manage-hub"
            onClick={() => navigate('/admin/volunteers')}
          >
            Review
          </button>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="quick-actions grid grid-cols-2 gap-4 mb-4">
        <div className="quick-action-card clay-card" onClick={() => navigate('/admin/manage')}>
          <ShieldCheck size={32} className="qa-icon" />
          <div>
            <h3>Food Verification</h3>
            <p>Perform safety checks on {pendingVerification.length} items</p>
          </div>
          <span className="qa-count">{pendingVerification.length} pending</span>
        </div>
        <div className="quick-action-card clay-card" onClick={() => navigate('/admin/manage')}>
          <ShoppingCart size={32} className="qa-icon" />
          <div>
            <h3>Receiver Requests</h3>
            <p>Approve and dispatch {pendingRequests.length} food requests</p>
          </div>
          <span className="qa-count">{pendingRequests.length} pending</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        {/* Verification Queue (Limited) */}
        <div className="dashboard-panel clay-card">
          <div className="panel-header">
            <div className="header-icon bg-blue"><ShieldCheck size={20} /></div>
            <h2>Verification Needed</h2>
          </div>
          {pendingVerification.length === 0 ? (
            <div className="empty-state clay-inset">
              <p>Everything is verified! Good job.</p>
            </div>
          ) : (
            <div className="donation-cards">
              {pendingVerification.slice(0, 2).map(don => (
                <div key={don.id} className="donation-card clay-inset">
                  <div className="card-top">
                    <h4>{don.name}</h4>
                    <span className={`badge badge-${don.type.toLowerCase()}`}>{don.type}</span>
                  </div>
                  <div className="card-mid">
                    <p><strong>Expiry:</strong> {don.expiry}</p>
                    {don.selfVolunteer && <span className="badge badge-self-volunteer mt-2">Self-Delivered to Hub</span>}
                  </div>
                  <div className="card-actions">
                    <button 
                      className="btn btn-primary w-full"
                      onClick={() => navigate('/admin/manage')}
                    >
                      Process in Dashboard
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Pending Requests (Limited) */}
        <div className="dashboard-panel clay-card">
          <div className="panel-header">
            <div className="header-icon bg-soft-green"><Clock size={20} /></div>
            <h2>Receiver Requests</h2>
          </div>
          {pendingRequests.length === 0 ? (
            <div className="empty-state clay-inset">
              <p>All requests processed.</p>
            </div>
          ) : (
            <div className="donation-cards">
              {pendingRequests.slice(0, 2).map(req => {
                 const donation = donations.find(d => d.id === req.donationId);
                 return (
                  <div key={req.id} className="donation-card border-l-orange clay-inset">
                    <div className="card-top">
                      <h4>{donation?.name || 'Food'}</h4>
                      <span className="badge badge-pending">Requested</span>
                    </div>
                    <div className="card-mid">
                      <p><strong>To:</strong> {req.receiverName}</p>
                      {req.selfVolunteer && <span className="badge badge-self-volunteer mt-2">Self-Collect from Hub</span>}
                    </div>
                    <div className="card-actions">
                      <button 
                        className="btn btn-outline w-full"
                        onClick={() => navigate('/admin/manage')}
                      >
                        Manage Dispatch
                      </button>
                    </div>
                  </div>
                 );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Hub Map & Nearby */}
      <div className="nearby-banks clay-card mt-4">
        <div className="panel-header">
          <div className="header-icon bg-soft-green"><MapPin size={20} /></div>
          <h2>VVIT Aaharasahay HUB Location</h2>
        </div>
        <div className="hub-info-row flex justify-between items-center p-4 clay-inset">
           <div className="hub-details flex gap-4 items-center">
              <MapPin className="text-primary" size={24} />
              <div>
                <h4>VVIT Aaharasahay HUB</h4>
                <p>Nambur, guntur</p>
              </div>
           </div>
           <div className="hub-timings flex gap-4">
              <Calendar size={20} className="text-secondary" />
              <span>Open: 6:00 AM - 11:30 PM (Daily)</span>
           </div>
        </div>
      </div>
    </div>
  );
};

export default FoodBank;
