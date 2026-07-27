import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Mail, Lock, Shield, User, ArrowRight, Eye, EyeOff, Heart, UtensilsCrossed } from 'lucide-react';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { login, currentUser, userIntent, setUserIntent } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [showRoleSelect, setShowRoleSelect] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  // Handle redirects and role selection visibility in a controlled effect
  useEffect(() => {
    if (currentUser) {
      if (currentUser.role === 'admin') {
        navigate('/admin/dashboard', { replace: true });
      } else if (userIntent) {
        navigate('/', { replace: true });
      } else {
        // Logged in user with no intent (e.g. after registration or change role)
        setShowRoleSelect(true);
      }
    }
  }, [currentUser, userIntent, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const result = login(formData.email, formData.password, isAdmin);

    if (result.success) {
      if (result.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        setShowRoleSelect(true);
      }
    } else {
      setError(result.message);
    }
  };

  const handleRoleSelect = (intent) => {
    setUserIntent(intent);
    // Navigation is handled by the useEffect above
  };

  // If already logged in and has intent, don't render login/role select
  if (currentUser && userIntent && currentUser.role !== 'admin') {
    return null;
  }

  // Role Selection Screen
  if (showRoleSelect && currentUser && currentUser.role !== 'admin') {
    return (
      <div className="login-page bg-clay animate-fade-in">
        <div className="role-select-container">
          <div className="role-select-card clay-card">
            <div className="role-select-header">
              <div className="role-select-avatar">
                {currentUser.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <h2>Welcome, <span className="text-gradient">{currentUser.name}!</span></h2>
              <p>What would you like to do today?</p>
            </div>

            <div className="role-select-options">
              <button
                className="role-select-btn donor-btn clay-card"
                onClick={() => handleRoleSelect('donor')}
              >
                <div className="role-btn-icon">
                  <Heart size={40} />
                </div>
                <div className="role-btn-content">
                  <h3>Donate Food ❤️</h3>
                  <p>Share surplus food and track your donations</p>
                </div>
                <ArrowRight size={24} className="role-btn-arrow" />
              </button>

              <button
                className="role-select-btn receiver-btn clay-card"
                onClick={() => handleRoleSelect('receiver')}
              >
                <div className="role-btn-icon">
                  <UtensilsCrossed size={40} />
                </div>
                <div className="role-btn-content">
                  <h3>Receive Food 🍽️</h3>
                  <p>Browse verified food and request delivery</p>
                </div>
                <ArrowRight size={24} className="role-btn-arrow" />
              </button>
            </div>

            <div className="role-select-note clay-inset">
              <p>🏦 All food is verified by our food bank before distribution for safety</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="login-page animate-fade-in">
      <div className="login-container">
        <div className="login-visual">
          <div className="login-visual-content">
            <div className="visual-icon-large">🍽️</div>
            <h2>Welcome Back to<br /><span className="text-gradient">Aaharsahay</span></h2>
            <p>Login to continue your journey of reducing food waste and feeding communities.</p>
            <div className="visual-stats">
              <div className="v-stat">
                <strong>11,000+</strong>
                <span>Meals Saved</span>
              </div>
              <div className="v-stat">
                <strong>450+</strong>
                <span>Partners</span>
              </div>
              <div className="v-stat">
                <strong>25t</strong>
                <span>CO₂ Offset</span>
              </div>
            </div>
          </div>
        </div>

        <div className="login-form-section clay-card">
          <div className="login-tabs">
            <button
              className={`login-tab ${!isAdmin ? 'active' : ''}`}
              onClick={() => { setIsAdmin(false); setError(''); }}
            >
              <User size={18} />
              User Login
            </button>
            <button
              className={`login-tab ${isAdmin ? 'active' : ''}`}
              onClick={() => { setIsAdmin(true); setError(''); }}
            >
              <Shield size={18} />
              Admin Login
            </button>
          </div>

          <div className="login-form-header">
            <h2>{isAdmin ? 'Admin Portal' : 'User Login'}</h2>
            <p>{isAdmin ? 'Manage food donations & volunteers' : 'Donate or receive surplus food'}</p>
          </div>

          {error && (
            <div className="login-error animate-fade-in">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="login-form">
            <div className="form-group">
              <label className="form-label">
                <Mail size={16} /> Email Address
              </label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder={isAdmin ? 'admin@aaharsahay.com' : 'your@email.com'}
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                <Lock size={16} /> Password
              </label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Enter your password"
                  required
                />
                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button type="submit" className="btn btn-primary w-full login-submit-btn">
              {isAdmin ? 'Access Dashboard' : 'Sign In'} <ArrowRight size={20} />
            </button>
          </form>

          {!isAdmin && (
            <div className="login-footer">
              <p>Don't have an account? <Link to="/register" className="link-primary">Register now</Link></p>
            </div>
          )}

          {/* Admin hint removed for security */}
        </div>
      </div>
    </div>
  );
};

export default Login;
