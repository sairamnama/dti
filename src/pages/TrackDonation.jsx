import React from 'react';
import { useAuth } from '../context/AuthContext';
import { ClipboardList, CheckCircle2, Clock, Truck, ShieldCheck, AlertCircle, Trash2, Leaf } from 'lucide-react';
import './TrackDonation.css';

const TrackDonation = ({ donations }) => {
  const { currentUser } = useAuth();
  
  const userDonations = donations.filter(d => d.donorId === currentUser?.id);

  const getStatusInfo = (status) => {
    switch (status) {
      case 'Available': return { label: 'Donated', icon: <CheckCircle2 size={24} />, color: 'completed' };
      case 'At Food Bank': return { label: 'At Food Bank', icon: <Clock size={24} />, color: 'current' };
      case 'Verified': return { label: 'Verified', icon: <ShieldCheck size={24} />, color: 'completed' };
      case 'Animal Use': return { label: 'Given to animals 🐕', icon: <Trash2 size={24} />, color: 'expired' };
      case 'Decomposition': return { label: 'Sent for decomposition ♻️', icon: <Leaf size={24} />, color: 'expired' };
      case 'Delivered': return { label: 'Delivered', icon: <Truck size={24} />, color: 'completed' };
      default: return { label: 'Pending', icon: <Clock size={24} />, color: 'pending' };
    }
  };

  const steps = [
    { key: 'Available', label: 'Donated', icon: <CheckCircle2 size={20} /> },
    { key: 'At Food Bank', label: 'In Hub', icon: <Clock size={20} /> },
    { key: 'Verified', label: 'Verified', icon: <ShieldCheck size={20} /> },
    { key: 'Delivered', label: 'Delivered', icon: <Truck size={20} /> }
  ];

  return (
    <div className="track-donation-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Track <span className="text-gradient">Donations</span></h1>
        <p className="page-subtitle">Real-time transparency of your contribution's journey from your door to those in need.</p>
      </div>

      {userDonations.length === 0 ? (
        <div className="empty-state-track clay-card">
          <ClipboardList size={64} className="empty-icon" />
          <h2>No donations yet</h2>
          <p>Start your journey by donating surplus food today!</p>
        </div>
      ) : (
        <div className="donations-tracker-list">
          {userDonations.map(don => {
            const currentStatus = don.foodBankStatus || don.status;
            const isCritical = ['Animal Use', 'Decomposition'].includes(currentStatus);
            const statusInfo = getStatusInfo(currentStatus);

            return (
              <div key={don.id} className="track-card clay-card">
                <div className="track-card-header">
                  <div className="track-info-main">
                    <h3>{don.name}</h3>
                    <p className="track-date">Donated on: {new Date(don.createdAt || Date.now()).toLocaleDateString()}</p>
                  </div>
                  <div className={`track-status-badge badge-${statusInfo.color}`}>
                    {statusInfo.icon}
                    <span>{statusInfo.label}</span>
                  </div>
                </div>

                {isCritical ? (
                  <div className="notification-banner warning animate-pulse">
                    <AlertCircle size={20} />
                    <span>
                      {currentStatus === 'Animal Use' 
                        ? 'Safety Check: Food was redirected for animal consumption.' 
                        : 'Safety Check: Food was sent for eco-friendly decomposition.'}
                    </span>
                  </div>
                ) : don.foodBankStatus === 'Verified' ? (
                  <div className="notification-banner success">
                    <ShieldCheck size={20} />
                    <span>Quality Verified: Your food is safe and ready for distribution!</span>
                  </div>
                ) : (
                  <div className="notification-banner info">
                    <ShieldCheck size={20} />
                    <span>Safety Check: “All donated food is first verified by the food bank before distribution to ensure safety.”</span>
                  </div>
                )}

                <div className="tracking-stepper-container clay-inset">
                  <div className="tracking-stepper">
                    {steps.map((step, index) => {
                      let state = 'pending';
                      const currentIdx = steps.findIndex(s => s.key === currentStatus);
                      const stepIdx = index;

                      if (currentStatus === step.key) state = 'current';
                      else if (currentIdx > stepIdx) state = 'completed';
                      else if (isCritical && stepIdx >= 2) state = 'expired';

                      return (
                        <React.Fragment key={step.key}>
                          <div className="stepper-step">
                            <div className={`stepper-icon ${state}`}>
                              {state === 'completed' ? <CheckCircle2 size={24} /> : step.icon}
                            </div>
                            <div className={`stepper-label ${state}`}>{step.label}</div>
                          </div>
                          {index < steps.length - 1 && (
                            <div className={`stepper-connector ${currentIdx > stepIdx ? 'completed' : state === 'current' ? 'current' : ''}`}></div>
                          )}
                        </React.Fragment>
                      );
                    })}
                  </div>
                </div>

                <div className="track-footer-info grid grid-cols-3 gap-4">
                  <div className="info-item">
                    <span className="info-label">Quantity</span>
                    <span className="info-value">{don.quantity}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Type</span>
                    <span className="info-value badge badge-veg">{don.type}</span>
                  </div>
                  <div className="info-item">
                    <span className="info-label">Delivery</span>
                    <span className="info-value">
                      {don.selfVolunteer ? '✅ Self Delivered' : '🚚 Volunteer Pickup'}
                    </span>
                  </div>
                </div>
                <div className="track-footer-meta clay-inset mt-4 p-4 text-center">
                   <p className="text-secondary font-bold" style={{ margin: 0 }}>💡 “Donor gets transparency of food usage”</p>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default TrackDonation;
