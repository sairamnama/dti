import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { HeartHandshake, Home, Utensils, LayoutDashboard, Users, Menu, X, Info, LogOut, User, ChevronDown, PackageCheck, Shield, ClipboardList, ShoppingCart, RefreshCw } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { currentUser, logout, isAdmin, userIntent, setUserIntent } = useAuth();
  const [show, setShow] = useState(true);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [showProfile, setShowProfile] = useState(false);

  const controlNavbar = () => {
    if (typeof window !== 'undefined') {
      if (window.scrollY > lastScrollY && window.scrollY > 100) {
        setShow(false);
        setIsOpen(false);
        setShowProfile(false);
      } else {
        setShow(true);
      }
      setLastScrollY(window.scrollY);
    }
  };

  useEffect(() => {
    window.addEventListener('scroll', controlNavbar);
    return () => window.removeEventListener('scroll', controlNavbar);
  }, [lastScrollY]);

  const handleLogout = () => {
    logout();
    setShowProfile(false);
    setIsOpen(false);
    navigate('/');
  };

  // Dynamic nav links based on role
  const getNavLinks = () => {
    if (!currentUser) {
      return [
        { name: 'Home', path: '/', icon: <Home size={20} /> },
        { name: 'About Us', path: '/about', icon: <Info size={20} /> },
      ];
    }

    if (isAdmin) {
      return [
        { name: 'Dashboard', path: '/admin/dashboard', icon: <LayoutDashboard size={20} /> },
        { name: 'Manage Food', path: '/admin/manage', icon: <PackageCheck size={20} /> },
        { name: 'Volunteers', path: '/admin/volunteers', icon: <Users size={20} /> },
      ];
    }

    // User (donor/receiver)
    if (userIntent === 'donor') {
      return [
        { name: 'Home', path: '/', icon: <Home size={20} /> },
        { name: 'Donate Food', path: '/donor', icon: <Utensils size={20} /> },
        { name: 'Track Donation', path: '/track-donation', icon: <ClipboardList size={20} /> },
        { name: 'About Us', path: '/about', icon: <Info size={20} /> },
      ];
    }

    if (userIntent === 'receiver') {
      return [
        { name: 'Home', path: '/', icon: <Home size={20} /> },
        { name: 'Receive Food', path: '/receiver', icon: <Users size={20} /> },
        { name: 'Track Request', path: '/track-request', icon: <ShoppingCart size={20} /> },
        { name: 'About Us', path: '/about', icon: <Info size={20} /> },
      ];
    }

    // Default for user with no intent yet (e.g., just registered/logged in)
    return [
      { name: 'Home', path: '/', icon: <Home size={20} /> },
      { name: 'About Us', path: '/about', icon: <Info size={20} /> },
    ];
  };

  const navLinks = getNavLinks();

  return (
    <nav className={`navbar ${show ? '' : 'hidden'} ${isOpen ? 'menu-open' : ''} clay-card`}>
      <div className="navbar-container">
        <Link to={isAdmin ? '/admin/dashboard' : '/'} className="navbar-logo" onClick={() => setIsOpen(false)}>
          <HeartHandshake className="logo-icon" size={32} />
          <span className="logo-text">Aaharsahay 🌱</span>
          {isAdmin && <span className="admin-badge">Admin</span>}
        </Link>

        {/* Mobile Toggle */}
        <button className="menu-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>

        <div className={`nav-menu ${isOpen ? 'active' : ''}`}>
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              onClick={() => setIsOpen(false)}
            >
              {link.icon}
              <span>{link.name}</span>
            </Link>
          ))}

          {/* Mobile-only auth actions */}
          <div className="mobile-actions">
            {currentUser ? (
              <>
                <div className="mobile-user-info clay-inset">
                  <User size={16} />
                  <span>{currentUser.name}</span>
                  <span className="mobile-role-badge">{currentUser.role}</span>
                </div>
                <button onClick={handleLogout} className="btn btn-danger w-full">
                  <LogOut size={18} /> Logout
                </button>
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary w-full" onClick={() => setIsOpen(false)}>Login</Link>
                <Link to="/register" className="btn btn-outline w-full" onClick={() => setIsOpen(false)} style={{ marginTop: '0.5rem' }}>Register</Link>
              </>
            )}
          </div>
        </div>

        <div className="nav-actions">
          {currentUser ? (
            <div className="profile-wrapper">
              <button
                className="profile-btn"
                onClick={() => setShowProfile(!showProfile)}
              >
                <div className="profile-avatar">
                  {currentUser.name.charAt(0).toUpperCase()}
                </div>
                <span className="profile-name">{currentUser.name}</span>
                <ChevronDown size={16} />
              </button>

              {showProfile && (
                <div className="profile-dropdown clay-card animate-fade-in">
                  <div className="profile-info">
                    <div className="profile-avatar-large">
                      {currentUser.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <h4>{currentUser.name}</h4>
                      <p>{currentUser.email}</p>
                      <span className={`badge badge-${currentUser.role}`}>{currentUser.role}</span>
                    </div>
                  </div>
                  {!isAdmin && (
                    <>
                      <div className="profile-detail">
                        <span className="badge badge-role-intent">
                          {userIntent === 'donor' ? '❤️ Donor Mode' : '🍽️ Receiver Mode'}
                        </span>
                      </div>
                      <hr className="profile-divider" />
                      <button
                        onClick={() => { setUserIntent(null); navigate('/login'); setShowProfile(false); }}
                        className="profile-action-btn"
                      >
                        <RefreshCw size={18} /> Change Role
                      </button>
                    </>
                  )}
                  <button onClick={handleLogout} className="profile-logout-btn">
                    <LogOut size={18} /> Logout
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div className="auth-buttons">
              <Link to="/login" className="btn btn-outline btn-sm-nav">Login</Link>
              <Link to="/register" className="btn btn-primary btn-sm-nav">Register</Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
