import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { User, Mail, Phone, Lock, ArrowRight, Eye, EyeOff } from 'lucide-react';
import './Login.css';

const Register = () => {
  const navigate = useNavigate();
  const { register, currentUser, setUserIntent } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    role: 'donor',
    password: ''
  });

  if (currentUser) {
    navigate('/', { replace: true });
    return null;
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    if (formData.password.length < 4) {
      setError('Password must be at least 4 characters.');
      return;
    }

    const result = register(formData);

    if (result.success) {
      setUserIntent(formData.role);
      navigate('/');
    } else {
      setError(result.message);
    }
  };

  return (
    <div className="register-page animate-fade-in">
      <div className="register-container">
        <div className="register-card clay-card">
          <div className="register-header">
            <div style={{ fontSize: '3rem', marginBottom: '0.5rem' }}>🌱</div>
            <h2>Join <span className="text-gradient">Aaharsahay</span></h2>
            <p>Create your account and start making a difference</p>
          </div>

          {error && (
            <div className="login-error animate-fade-in">
              <span>⚠️</span> {error}
            </div>
          )}

          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label className="form-label"><User size={16} /> Full Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="form-input"
                placeholder="Enter your full name"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label"><Mail size={16} /> Email Address</label>
              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                className="form-input"
                placeholder="your@email.com"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label"><Phone size={16} /> Phone Number 📱</label>
              <input
                type="tel"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="form-input"
                placeholder="+91 98765 43210"
                required
              />
            </div>

            <div className="form-group">
              <label className="form-label">I want to</label>
              <div className="role-selector">
                <label className={`role-option ${formData.role === 'donor' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="donor"
                    checked={formData.role === 'donor'}
                    onChange={handleChange}
                  />
                  <span className="role-emoji">🤝</span>
                  Donate Food
                </label>
                <label className={`role-option ${formData.role === 'receiver' ? 'active' : ''}`}>
                  <input
                    type="radio"
                    name="role"
                    value="receiver"
                    checked={formData.role === 'receiver'}
                    onChange={handleChange}
                  />
                  <span className="role-emoji">🍽️</span>
                  Receive Food
                </label>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label"><Lock size={16} /> Password</label>
              <div className="password-input-wrapper">
                <input
                  type={showPassword ? 'text' : 'password'}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="form-input"
                  placeholder="Create a password"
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
              Create Account <ArrowRight size={20} />
            </button>
          </form>

          <div className="register-footer">
            <p>Already have an account? <Link to="/login" className="link-primary">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
