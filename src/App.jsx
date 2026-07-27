import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { CheckCircle2, AlertCircle, Info } from 'lucide-react';
import { AuthProvider, useAuth } from './context/AuthContext';
import ProtectedRoute from './components/ProtectedRoute';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Donor from './pages/Donor';
import FoodBank from './pages/FoodBank';
import Receiver from './pages/Receiver';
import Volunteer from './pages/Volunteer';
import AboutUs from './pages/AboutUs';
import ManageFood from './pages/ManageFood';
import TrackDonation from './pages/TrackDonation';
import TrackRequest from './pages/TrackRequest';
import './App.css';

const Toast = ({ message, type, onClose }) => {
  useEffect(() => {
    const timer = setTimeout(onClose, 4000);
    return () => clearTimeout(timer);
  }, [onClose]);

  const icons = {
    success: <CheckCircle2 size={24} className="toast-icon" />,
    error: <AlertCircle size={24} className="toast-icon" />,
    info: <Info size={24} className="toast-icon" />
  };

  return (
    <div className={`toast-notification clay-card animate-slide-in ${type}`}>
      <div className={`toast-icon-wrapper bg-${type}`}>{icons[type]}</div>
      <p className="toast-message">{message}</p>
    </div>
  );
};

function App() {
  const [toast, setToast] = useState(null);
  
  // Advanced Donation State
  const [donations, setDonations] = useState(() => {
    const saved = localStorage.getItem('zwDonations');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fall through */ }
    }
    return [
      {
        id: "1",
        name: "10 Boxes of Pizza",
        quantity: "30 people",
        location: "VVIT Aaharasahay HUB, Nambur",
        expiry: "2 Hours",
        type: "Non-Veg",
        status: "Available",
        foodBankStatus: "Verified",
        donorName: "Rahul Sharma",
        donorPhone: "+91 98765 43210",
        donorId: "donor-123",
        selfVolunteer: false,
        coordinates: [16.3197, 80.5349],
        createdAt: new Date().toISOString()
      },
      {
        id: "2",
        name: "Fresh Veggies & Rice",
        quantity: "15 people",
        location: "Green Leaf Restaurant",
        expiry: "4 Hours",
        type: "Veg",
        status: "Available",
        foodBankStatus: "Verified",
        donorName: "Ananya Reddy",
        donorPhone: "+91 87654 32109",
        donorId: "donor-456",
        selfVolunteer: true,
        coordinates: [51.515, -0.1],
        createdAt: new Date().toISOString()
      }
    ];
  });

  // Receiver Requests State
  const [requests, setRequests] = useState(() => {
    const saved = localStorage.getItem('zwRequests');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fall through */ }
    }
    return [];
  });

  // Volunteers State (Permanent)
  const [volunteers, setVolunteers] = useState(() => {
    const saved = localStorage.getItem('zwVolunteers');
    if (saved) {
      try { return JSON.parse(saved); } catch { /* fall through */ }
    }
    return [
      { id: 1, name: "Sairam", phone: "+91 99887 76655", status: "Active", availability: "Weekends", task: "None", type: "Permanent" },
      { id: 2, name: "Rahul K", phone: "+91 88776 65544", status: "Active", availability: "Flexible", task: "None", type: "Permanent" },
      { id: 3, name: "Ananya P", phone: "+91 77665 54433", status: "Idle", availability: "Weekdays", task: "None", type: "Permanent" }
    ];
  });

  // Persist state
  useEffect(() => {
    localStorage.setItem('zwDonations', JSON.stringify(donations));
  }, [donations]);

  useEffect(() => {
    localStorage.setItem('zwRequests', JSON.stringify(requests));
  }, [requests]);

  useEffect(() => {
    localStorage.setItem('zwVolunteers', JSON.stringify(volunteers));
  }, [volunteers]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
  };

  // Handlers
  const addDonation = (newDonation) => {
    setDonations(prev => [{ 
      ...newDonation, 
      id: Date.now().toString(), 
      status: "Available",
      foodBankStatus: "Pending",
      coordinates: [51.5 + Math.random() * 0.1, -0.1 + Math.random() * 0.1],
      createdAt: new Date().toISOString()
    }, ...prev]);
    showToast("Donation Posted! Sending to Food Bank for verification.", "success");
  };

  const updateDonationStatus = (id, newStatus) => {
    setDonations(prev => prev.map(don => 
      don.id === id ? { ...don, status: newStatus } : don
    ));
    showToast(`Status Updated: ${newStatus}`, "info");
  };

  const verifyFood = (id, checkStatus) => {
    setDonations(prev => prev.map(don => 
      don.id === id ? { 
        ...don, 
        foodBankStatus: checkStatus,
        status: checkStatus === 'Verified' ? 'Available' : 'Unavailable'
      } : don
    ));
    showToast(`Verification: Food marked as ${checkStatus}`, "info");
  };

  const addRequest = (requestData) => {
    const newReq = {
      ...requestData,
      id: Date.now().toString(),
      status: 'Pending',
      createdAt: new Date().toISOString()
    };
    setRequests(prev => [newReq, ...prev]);
    showToast("Request Sent to Food Bank!", "success");
  };

  const updateRequestStatus = (id, newStatus) => {
    setRequests(prev => prev.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
    showToast(`Request ${newStatus}`, "info");
  };

  const assignRequestVolunteer = (requestId, volunteerName) => {
    setRequests(prev => prev.map(req =>
      req.id === requestId ? { ...req, assignedVolunteer: volunteerName, status: 'Packed' } : req
    ));
    showToast(`Volunteer ${volunteerName} assigned to request!`, "success");
  };

  const addVolunteer = (volunteer) => {
    setVolunteers(prev => [...prev, { ...volunteer, id: Date.now(), status: "Active", task: "None", type: "Permanent" }]);
    showToast("Volunteer added successfully!", "success");
  };

  return (
    <Router>
      <AuthProvider>
        <div className="app-container">
          <Navbar />
          <main className="main-content flex-grow animate-fade-in">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home donations={donations} />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/about" element={<AboutUs />} />

              {/* Donor Flow */}
              <Route path="/donor" element={
                <ProtectedRoute allowedRoles={['donor', 'receiver']}>
                  <Donor addDonation={addDonation} donations={donations} />
                </ProtectedRoute>
              } />
              <Route path="/track-donation" element={
                <ProtectedRoute allowedRoles={['donor', 'receiver']}>
                  <TrackDonation donations={donations} />
                </ProtectedRoute>
              } />

              {/* Receiver Flow */}
              <Route path="/receiver" element={
                <ProtectedRoute allowedRoles={['donor', 'receiver']}>
                  <Receiver 
                    donations={donations} 
                    addRequest={addRequest} 
                    requests={requests}
                    showToast={showToast} 
                  />
                </ProtectedRoute>
              } />
              <Route path="/track-request" element={
                <ProtectedRoute allowedRoles={['donor', 'receiver']}>
                  <TrackRequest requests={requests} donations={donations} />
                </ProtectedRoute>
              } />

              {/* Admin Flow */}
              <Route path="/admin/dashboard" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <FoodBank 
                    donations={donations} 
                    requests={requests}
                    volunteers={volunteers} 
                    verifyFood={verifyFood}
                  />
                </ProtectedRoute>
              } />
              <Route path="/admin/manage" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <ManageFood 
                    donations={donations} 
                    requests={requests}
                    volunteers={volunteers}
                    verifyFood={verifyFood}
                    updateRequestStatus={updateRequestStatus}
                    assignRequestVolunteer={assignRequestVolunteer}
                  />
                </ProtectedRoute>
              } />
              <Route path="/admin/volunteers" element={
                <ProtectedRoute allowedRoles={['admin']}>
                  <Volunteer 
                    showToast={showToast} 
                    volunteers={volunteers} 
                    addVolunteer={addVolunteer}
                    donations={donations}
                    requests={requests}
                  />
                </ProtectedRoute>
              } />
            </Routes>
          </main>
          <Footer />
          {toast && (
            <Toast 
              message={toast.message} 
              type={toast.type} 
              onClose={() => setToast(null)} 
            />
          )}
        </div>
      </AuthProvider>
    </Router>
  );
}

export default App;
