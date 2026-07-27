import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { ShoppingCart, CheckCircle2, Clock, Truck, Package, MapPin, Phone, AlertCircle, Calendar, Copy, Navigation, ExternalLink } from 'lucide-react';
import './TrackRequest.css';

const CountdownTimer = ({ durationHours = 2 }) => {
  const [timeLeft, setTimeLeft] = useState(durationHours * 3600);
  
  useEffect(() => {
    const interval = setInterval(() => {
      setTimeLeft(prev => prev > 0 ? prev - 1 : 0);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  if (timeLeft === 0) {
    return <span className="sc-value text-danger" style={{ fontWeight: '700', color: '#ef4444' }}>❌ Expired - Sent to compost</span>;
  }

  const h = Math.floor(timeLeft / 3600);
  const m = Math.floor((timeLeft % 3600) / 60);
  const s = timeLeft % 60;
  return <span className="sc-value text-warning font-mono" style={{ fontWeight: '800' }}>{`${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`}</span>;
};

const TrackRequest = ({ requests, donations }) => {
  const { currentUser } = useAuth();

  const userRequests = requests.filter(r => r.receiverId === currentUser?.id);

  // Helper to find original donation details
  const getDonationById = (id) => donations.find(d => d.id === id);

  const getStatusInfo = (status) => {
    switch (status) {
      case 'Accepted': return { label: 'Approved', icon: <CheckCircle2 size={24} />, color: 'completed' };
      case 'Packed': return { label: 'Packed', icon: <Package size={24} />, color: 'current' };
      case 'Out for Delivery': return { label: 'On the Way', icon: <Truck size={24} />, color: 'current' };
      case 'Delivered': return { label: 'Delivered', icon: <CheckCircle2 size={24} />, color: 'completed' };
      default: return { label: 'Pending', icon: <Clock size={24} />, color: 'pending' };
    }
  };

  const steps = [
    { key: 'Accepted', label: 'Approved', icon: <CheckCircle2 size={20} /> },
    { key: 'Packed', label: 'Packed', icon: <Package size={20} /> },
    { key: 'Out for Delivery', label: 'Delivery', icon: <Truck size={20} /> },
    { key: 'Delivered', label: 'Delivered', icon: <CheckCircle2 size={20} /> }
  ];

  return (
    <div className="track-request-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Track <span className="text-gradient">Requests</span></h1>
        <p className="page-subtitle">Monitoring your food requests from approval to final mile delivery or self-collection hub.</p>
      </div>

      {userRequests.length === 0 ? (
        <div className="empty-state-track clay-card">
          <ShoppingCart size={64} className="empty-icon" />
          <h2>No active requests</h2>
          <p>Find surplus food in the Community Hub and place a request!</p>
        </div>
      ) : (
        <div className="requests-tracker-list">
          {userRequests.map(req => {
            const donation = getDonationById(req.donationId);
            const statusInfo = getStatusInfo(req.status);
            const isSelfVolunteer = req.selfVolunteer;

            return (
              <div key={req.id} className="track-card clay-card">
                <div className="track-card-header">
                  <div className="track-info-main">
                    <h3>{donation?.name || 'Food Item'}</h3>
                    <p className="track-id">Request ID: #AS-{req.id.slice(-6)}</p>
                  </div>
                  <div className={`track-status-badge badge-${statusInfo.color}`}>
                    {statusInfo.icon}
                    <span>{statusInfo.label}</span>
                  </div>
                </div>

                {isSelfVolunteer ? (
                  <div className="self-collect-panel clay-inset" style={{ borderLeftWidth: '4px' }}>
                    <div className="self-collect-header" style={{ marginBottom: '20px' }}>
                      <MapPin size={24} className="text-primary" />
                      <h4 style={{ fontWeight: '700' }}>Self-Collection Mode 📍</h4>
                    </div>
                    <div className="self-collect-content grid grid-cols-2 gap-y-6 gap-x-4">
                      <div className="sc-item">
                        <span className="sc-label">Food Bank Point</span>
                        <div className="flex justify-between items-center pr-4">
                           <span className="sc-value">Aaharsahay Central Food Bank</span>
                           <button className="copy-btn" onClick={() => {
                             navigator.clipboard.writeText("8GVF+MQ Namburu, Andhra Pradesh");
                             alert("Address copied!");
                           }} title="Copy Address">
                              <Copy size={14} />
                           </button>
                        </div>
                        <span className="sc-subtext">8GVF+MQ Namburu, Andhra Pradesh</span>
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Time Remaining</span>
                        <CountdownTimer durationHours={2} />
                        <span className="sc-subtext">Collect before it expires!</span>
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Support Contact</span>
                        <a href="tel:+917981118292" className="sc-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Phone size={16} /> +91 7981118292
                        </a>
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Required ID</span>
                        <span className="sc-value">Order #AS-{req.id.slice(-6)}</span>
                      </div>
                    </div>
                    
                    {/* Interactive Map Card */}
                    <div className="interactive-map-card clay-card" onClick={() => window.open('https://www.google.com/maps/search/?api=1&query=8GVF+MQ+Namburu+Andhra+Pradesh')} style={{ marginTop: '24px', cursor: 'pointer', transition: 'all 0.2s ease', position: 'relative' }}>
                      <div className="flex flex-col items-center justify-center">
                        <Navigation size={32} className="text-primary map-icon-bounce" style={{ marginBottom: '8px' }} />
                        <p style={{ fontWeight: '700', color: '#1e293b' }}>Tap to open directions</p>
                        <span style={{ fontSize: '0.75rem', color: '#64748b', marginTop: '4px' }}>Navigate to 8GVF+MQ Namburu</span>
                      </div>
                      <ExternalLink size={16} style={{ position: 'absolute', top: '16px', right: '16px', color: '#94a3b8' }} />
                    </div>

                    <div className="admin-guide-note clay-card mt-4 p-3 text-sm text-secondary">
                      <p>💡 “Admin sees receiver contact & guides them for smooth hub retrieval”</p>
                    </div>
                    
                    <div className="alert-banner bg-soft-red mt-4 p-3 text-center" style={{ borderRadius: '12px', fontSize: '0.85rem', fontWeight: '700', color: '#b91c1c' }}>
                      <AlertCircle size={16} className="inline mr-2" />
                      Collect before expiry
                    </div>
                  </div>
                ) : (
                  <div className="non-self-collect-panel clay-inset" style={{ padding: '24px', marginBottom: '20px', borderRadius: '16px', background: 'white' }}>
                    <div className="notification-banner info w-full" style={{ marginBottom: '24px', background: '#eff6ff', color: '#1e40af', padding: '12px', borderRadius: '12px', display: 'flex', alignItems: 'center', gap: '10px' }}>
                      <AlertCircle size={20} />
                      <span style={{ fontWeight: '700', fontSize: '0.9rem' }}>Delivery will be handled by assigned volunteer</span>
                    </div>

                    <div className="grid grid-cols-2 gap-y-6 gap-x-4">
                      <div className="sc-item">
                        <span className="sc-label">Food Bank Name</span>
                        <span className="sc-value">Aaharsahay Central Food Bank</span>
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Expiry Time</span>
                        <CountdownTimer durationHours={2} />
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Admin Contact</span>
                        <a href="tel:+917981118292" className="sc-link" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                          <Phone size={16} /> +91 7981118292
                        </a>
                      </div>
                      <div className="sc-item">
                        <span className="sc-label">Assigned Volunteer</span>
                        <span className="sc-value" style={{ color: '#6366f1' }}>{req.assignedVolunteer ? `🚶 ${req.assignedVolunteer}` : '⏳ Assigning...'}</span>
                      </div>
                    </div>

                    {/* Minimal Tracking Progress instead of complex stepper for "Limited details" */}
                    <div className="mt-8 pt-4 border-t border-slate-100">
                       <p className="text-xs text-slate-400 font-bold uppercase tracking-widest mb-4">Tracking Progress</p>
                       <div className="flex justify-between items-center px-2">
                          {steps.map((step, idx) => {
                             const statusOrder = ['Pending', 'Accepted', 'Packed', 'Out for Delivery', 'Delivered'];
                             const currentIdx = statusOrder.indexOf(req.status);
                             const stepIdx = statusOrder.indexOf(step.key);
                             const isCurrent = req.status === step.key;
                             const isPast = currentIdx > stepIdx;

                             return (
                               <div key={step.key} className="flex flex-col items-center gap-2" style={{ opacity: isPast || isCurrent ? 1 : 0.4 }}>
                                  <div className={`w-8 h-8 rounded-full flex items-center justify-center ${isPast ? 'bg-green-500 text-white' : isCurrent ? 'bg-primary text-white scale-110 shadow-lg' : 'bg-slate-200 text-slate-500'}`}>
                                     {isPast ? <CheckCircle2 size={16} /> : step.icon}
                                  </div>
                                  <span className="text-[10px] font-bold uppercase">{step.label}</span>
                               </div>
                             )
                          })}
                       </div>
                    </div>
                  </div>
                )}

                <div className="track-footer-info grid grid-cols-3 gap-4">
                  <div className="info-item">
                    <span className="info-label">Requested From</span>
                    <span className="info-value">Community Hub</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Type</span>
                    <span className={`badge badge-${donation?.type?.toLowerCase() || 'veg'}`}>{donation?.type || 'Veg'}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Volunteer</span>
                    <span className="info-value">
                      {req.assignedVolunteer ? `🚶 ${req.assignedVolunteer}` : isSelfVolunteer ? '👤 Self Collect' : '⏳ Assigning...'}
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TrackRequest;
