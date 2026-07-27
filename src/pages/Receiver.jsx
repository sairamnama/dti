import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { MapPin, Phone, CheckCircle2, Search, Filter } from 'lucide-react';
import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import './Receiver.css';

// Custom component to handle map centering
function RecenterMap({ center }) {
  const map = useMap();
  useEffect(() => {
    map.setView(center);
  }, [center]);
  return null;
}

// Fix for default marker icon issues in React-Leaflet
import icon from 'leaflet/dist/images/marker-icon.png';
import iconShadow from 'leaflet/dist/images/marker-shadow.png';
let DefaultIcon = L.icon({
    iconUrl: icon,
    shadowUrl: iconShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41]
});

// Custom Blue Marker for User
let UserIcon = L.icon({
  iconUrl: icon,
  shadowUrl: iconShadow,
  iconSize: [35, 55],
  iconAnchor: [17, 55],
  className: 'user-marker-icon'
});

L.Marker.prototype.options.icon = DefaultIcon;

const Receiver = ({ donations, addRequest, requests, showToast }) => {
  const { currentUser } = useAuth();
  const verifiedDonations = donations.filter(d => d.foodBankStatus === 'Verified');
  const [claimedDonation, setClaimedDonation] = useState(null);
  const [userLocation, setUserLocation] = useState([16.3197, 80.5349]); // Default VVIT
  const [searchTerm, setSearchTerm] = useState('');
  const [isSelfVolunteer, setIsSelfVolunteer] = useState(false);

  useEffect(() => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          const { latitude, longitude } = position.coords;
          setUserLocation([latitude, longitude]);
        },
        (error) => {
          console.error("Error getting location:", error);
        }
      );
    }
  }, []);

  const handleClaim = (donation) => {
    if (requests.some(r => r.donationId === donation.id && r.receiverId === currentUser?.id)) {
      showToast("Request already sent for this item", "info");
      return;
    }
    
    addRequest({
      donationId: donation.id,
      receiverId: currentUser?.id,
      receiverName: currentUser?.name || 'User',
      receiverPhone: currentUser?.phone || 'N/A',
      selfVolunteer: isSelfVolunteer,
    });
    setClaimedDonation(donation.id);
    setTimeout(() => setClaimedDonation(null), 3000);
  };

  const isRequested = (donationId) => {
    return requests.some(r => r.donationId === donationId && r.receiverId === currentUser?.id);
  };

  const filteredDonations = verifiedDonations.filter(d =>
    d.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    d.location.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="receiver-page animate-fade-in">
      <div className="page-header">
        <h1 className="page-title">Community <span className="text-gradient">Hub</span></h1>
        <p className="page-subtitle">Connecting local needs with immediate surplus resources through a functional 3D-styled map and listing.</p>
      </div>

      <div className="receiver-toolbar flex justify-between items-center gap-6" style={{ marginBottom: '40px' }}>
        <div className="search-box clay-inset flex-1">
          <Search size={20} className="text-secondary" />
          <input 
            type="text" 
            placeholder="Search by location or food name..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>
        <div className="filter-actions flex gap-4 justify-end items-center">
          <div 
            className={`self-volunteer-toggle self-toggle-mini ${isSelfVolunteer ? 'active' : ''}`}
            onClick={() => setIsSelfVolunteer(!isSelfVolunteer)}
            style={{ margin: 0, padding: '0.4rem 0.8rem', borderRadius: '15px' }}
          >
            <div className="toggle-switch" style={{ width: '36px', height: '20px' }}></div>
            <span style={{ fontSize: '0.8rem', fontWeight: 600 }}>Collect Myself</span>
          </div>
          <button className="btn btn-outline btn-sm"><Filter size={18} /> Filters</button>
        </div>
      </div>

      <div className="receiver-content grid grid-cols-2">
        {/* Available Food List */}
        <div className="food-list-panel clay-card">
          <div className="panel-header">
            <div className="header-icon"><MapPin size={20} /></div>
            <h2>Local Surplus</h2>
            <span className="badge badge-accepted">{filteredDonations.length} Active</span>
          </div>

          {filteredDonations.length === 0 ? (
            <div className="empty-state clay-inset">
              <p>No food available in your area. Set an alert!</p>
            </div>
          ) : (
            <div className="food-list">
              {filteredDonations.map(don => (
                <div key={don.id} className="food-item clay-inset">
                  <div className="food-item-header">
                    <h4>{don.name}</h4>
                    <span className={`badge badge-${don.type === 'Veg' ? 'veg' : 'nonveg'}`}>{don.type}</span>
                  </div>
                  <div className="food-item-body">
                    <p><MapPin size={16} className="text-primary" /> Hub Pickup: VVIT Aaharasahay HUB</p>
                    <p><strong>Feeds:</strong> {don.quantity}</p>
                    {don.expiry && <p><strong>Expires in:</strong> {don.expiry}</p>}
                    <p className="safety-tag">🛡️ Quality Verified by Food Bank</p>
                  </div>

                  {/* Donor Contact Info */}
                  {don.donorName && (
                    <div className="donor-contact-box">
                      <div className="donor-contact-info">
                        <span className="donor-name-tag">👤 {don.donorName}</span>
                        {don.donorPhone && (
                          <a href={`tel:${don.donorPhone}`} className="donor-phone-link">
                            <Phone size={14} /> {don.donorPhone}
                          </a>
                        )}
                      </div>
                    </div>
                  )}

                  <div className="food-item-actions">
                    {claimedDonation === don.id || isRequested(don.id) ? (
                      <button className="btn btn-success w-full" disabled>
                        <CheckCircle2 size={18} /> {isRequested(don.id) ? 'Requested' : 'Request Sent!'}
                      </button>
                    ) : (
                      <div className="flex gap-4">
                        <button 
                          className="btn btn-primary flex-1"
                          onClick={() => handleClaim(don)}
                        >
                          Request Delivery
                        </button>
                        <button className="btn btn-outline call-btn" onClick={() => window.open('tel:+917981118292')}>
                           <Phone size={18} /> Hub
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Real Map Integration */}
        <div className="map-panel clay-card">
          <div className="panel-header">
            <h2>Live Location Map</h2>
          </div>
          <div className="real-map-container clay-inset">
            <MapContainer center={userLocation} zoom={13} scrollWheelZoom={false} style={{ height: '100%', width: '100%', borderRadius: '25px' }}>
              <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />
              <RecenterMap center={userLocation} />
              <Marker position={userLocation} icon={UserIcon}>
                <Popup><strong>You are here</strong></Popup>
              </Marker>
              {filteredDonations.map(don => (
                don.coordinates && (
                  <Marker key={don.id} position={don.coordinates}>
                    <Popup>
                      <strong>{don.name}</strong> <br /> {don.location}
                      {don.donorPhone && <><br />📞 {don.donorPhone}</>}
                    </Popup>
                  </Marker>
                )
              ))}
            </MapContainer>
          </div>
          <div className="map-legend mt-4 grid grid-cols-2">
            <div className="legend-item flex items-center gap-2">
              <div className="dot bg-danger"></div> <span>Available Food</span>
            </div>
            <div className="legend-item flex items-center gap-2">
              <div className="dot bg-primary"></div> <span>Verified Locations</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Receiver;
