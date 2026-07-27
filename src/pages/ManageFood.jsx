import React, { useState } from 'react';
import { Check, X, Truck, PackageCheck, Clock, Users, Inbox, ChevronDown, ShieldCheck, AlertCircle, ShoppingCart, UserCheck, Trash2, Leaf } from 'lucide-react';
import './ManageFood.css';

const ManageFood = ({ 
  donations, 
  requests, 
  volunteers, 
  verifyFood, 
  updateRequestStatus, 
  assignRequestVolunteer 
}) => {
  const [activeTab, setActiveTab] = useState('incoming');
  const [assigningId, setAssigningId] = useState(null);

  // Filters
  const incoming = donations.filter(d => d.foodBankStatus === 'Pending');
  const forVerification = donations.filter(d => d.foodBankStatus === 'Pending' || d.status === 'Available'); // Simulating a verification queue
  const receiverRequests = requests.filter(r => r.status === 'Pending');
  const acceptedRequests = requests.filter(r => ['Accepted', 'Packed', 'Out for Delivery'].includes(r.status));
  const deliveredRequests = requests.filter(r => r.status === 'Delivered');

  const tabs = [
    { key: 'incoming', label: 'Incoming', count: incoming.length, icon: <Inbox size={18} /> },
    { key: 'verification', label: 'Verification', count: incoming.length, icon: <ShieldCheck size={18} /> },
    { key: 'requests', label: 'Requests', count: receiverRequests.length, icon: <ShoppingCart size={18} /> },
    { key: 'delivery', label: 'Deliveries', count: acceptedRequests.length, icon: <Truck size={18} /> }
  ];

  const handleVerify = (id, status) => {
    verifyFood(id, status);
  };

  const handleAssign = (requestId, volunteerName) => {
    assignRequestVolunteer(requestId, volunteerName);
    setAssigningId(null);
  };

  const renderDonationCard = (don) => (
    <div key={don.id} className="manage-food-card clay-inset">
      <div className="mf-card-header">
        <div>
          <h4>{don.name}</h4>
          <span className={`badge badge-${don.type.toLowerCase()}`}>{don.type}</span>
        </div>
        {don.selfVolunteer && <span className="badge badge-self-volunteer">⚡ Self-Volunteer</span>}
      </div>
      
      <div className="mf-card-body">
        <p><strong>From:</strong> {don.donorName}</p>
        <p><strong>Location:</strong> {don.location}</p>
        <p><strong>Fresh for:</strong> {don.expiry}</p>
      </div>

      <div className="mf-card-actions verification-actions">
        <button className="btn btn-success btn-sm btn-verify" onClick={() => handleVerify(don.id, 'Verified')}>
          <ShieldCheck size={16} /> Human Use
        </button>
        <button className="btn btn-warning btn-sm btn-verify" onClick={() => handleVerify(don.id, 'Animal Use')}>
          <Trash2 size={16} /> Animals
        </button>
        <button className="btn btn-danger btn-sm btn-verify" onClick={() => handleVerify(don.id, 'Decomposition')}>
          <Leaf size={16} /> Compost
        </button>
      </div>
    </div>
  );

  const renderRequestCard = (req) => {
    const donation = donations.find(d => d.id === req.donationId);
    return (
      <div key={req.id} className="manage-food-card clay-inset request-card">
        <div className="mf-card-header">
          <div>
            <h4>{donation?.name || 'Food Item'}</h4>
            <span className="badge badge-pending">Request pending</span>
          </div>
          {req.selfVolunteer && <span className="badge badge-self-volunteer">👤 Self-Collect</span>}
        </div>
        
        <div className="mf-card-body">
          <p><strong>Receiver:</strong> {req.receiverName}</p>
          <p><strong>Contact:</strong> 📞 {req.receiverPhone}</p>
          <p><strong>Request ID:</strong> #ZW-{req.id.slice(-6)}</p>
        </div>

        <div className="mf-card-actions">
          {req.status === 'Pending' ? (
            <>
              <button 
                className="btn btn-primary btn-sm" 
                onClick={() => updateRequestStatus(req.id, 'Accepted')}
              >
                <Check size={16} /> Approve
              </button>
              <button 
                className="btn btn-danger btn-sm" 
                onClick={() => updateRequestStatus(req.id, 'Rejected')}
              >
                <X size={16} /> Reject
              </button>
            </>
          ) : req.status === 'Accepted' && !req.selfVolunteer ? (
            <div className="assign-volunteer-wrapper">
              <button 
                className="btn btn-outline btn-sm w-full"
                onClick={() => setAssigningId(assigningId === req.id ? null : req.id)}
              >
                <Users size={16} /> Assign Volunteer
              </button>
              {assigningId === req.id && (
                <div className="volunteer-dropdown clay-card animate-fade-in">
                  {volunteers.map(v => (
                    <button 
                      key={v.id} 
                      className="volunteer-option"
                      onClick={() => handleAssign(req.id, v.name)}
                    >
                      <span>{v.name}</span>
                      <small>{v.availability}</small>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ) : req.status === 'Accepted' && req.selfVolunteer ? (
             <div className="self-collect-guide-admin clay-inset p-3 bg-soft-green text-center">
               <div className="badge badge-accepted mb-2">Ready for Hub Pickup</div>
               <p className="text-secondary text-xs">💡 Admin Note: “Guide them via 📞 {req.receiverPhone} for VVIT Aaharasahay HUB retrieval”</p>
             </div>
          ) : (
            <button 
              className="btn btn-success btn-sm w-full" 
              onClick={() => updateRequestStatus(req.id, 'Delivered')}
            >
              <Truck size={16} /> Mark Delivered
            </button>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="manage-food-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Hub <span className="text-gradient">Operations</span></h1>
        <p className="page-subtitle">Ensuring food safety through verification and managing last-mile distribution logistics.</p>
      </div>

      <div className="mf-tabs clay-card">
        {tabs.map(tab => (
          <button
            key={tab.key}
            className={`mf-tab ${activeTab === tab.key ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.key)}
          >
            {tab.icon}
            <span className="tab-label">{tab.label}</span>
            <span className="tab-count">{tab.count}</span>
          </button>
        ))}
      </div>

      <div className="mf-content mt-4">
        {activeTab === 'verification' && (
          <div className="mf-grid">
            {incoming.length === 0 ? (
               <div className="empty-state clay-card w-full"><p>No food pending verification.</p></div>
            ) : incoming.map(don => renderDonationCard(don))}
          </div>
        )}

        {activeTab === 'requests' && (
          <div className="mf-grid">
            {receiverRequests.length === 0 ? (
               <div className="empty-state clay-card w-full"><p>No pending receiver requests.</p></div>
            ) : receiverRequests.map(req => renderRequestCard(req))}
          </div>
        )}

        {activeTab === 'delivery' && (
          <div className="mf-grid">
            {acceptedRequests.length === 0 ? (
               <div className="empty-state clay-card w-full"><p>No active deliveries.</p></div>
            ) : acceptedRequests.map(req => renderRequestCard(req))}
          </div>
        )}

        {activeTab === 'incoming' && (
          <div className="incoming-overview clay-card p-8">
             <div className="grid grid-cols-2 gap-8">
                <div className="overview-stat clay-inset p-6">
                   <ShieldCheck className="text-primary mb-2" size={32} />
                   <h3>Verification Queue</h3>
                   <p>Currently {incoming.length} items waiting for safety check.</p>
                   <button className="btn btn-outline btn-sm mt-4" onClick={() => setActiveTab('verification')}>Review Now</button>
                </div>
                <div className="overview-stat clay-inset p-6">
                   <ShoppingCart className="text-secondary mb-2" size={32} />
                   <h3>Fresh Requests</h3>
                   <p>Currently {receiverRequests.length} community members waiting for food.</p>
                   <button className="btn btn-outline btn-sm mt-4" onClick={() => setActiveTab('requests')}>Manage Requests</button>
                </div>
             </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ManageFood;
