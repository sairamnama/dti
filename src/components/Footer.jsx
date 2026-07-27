import React from 'react';
import { Link } from 'react-router-dom';
import { Heart, ShieldCheck, Github, Twitter, Instagram, Mail, MapPin, Phone } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="main-footer clay-card">
      <div className="footer-grid grid grid-cols-4">
        {/* Brand Section */}
        <div className="footer-brand">
          <div className="footer-logo">
            <span className="logo-emoji">🌱</span>
            <h2 className="text-gradient">Aaharsahay</h2>
          </div>
          <p className="footer-desc">
            The world's most advanced platform for surplus food redirection. Ensuring <strong>food safety</strong> and maximizing impact through smart logistics.
          </p>
          <div className="footer-socials">
            <a href="#" className="social-icon"><Twitter size={18} /></a>
            <a href="#" className="social-icon"><Instagram size={18} /></a>
            <a href="#" className="social-icon"><Github size={18} /></a>
          </div>
        </div>

        {/* Links Section */}
        <div className="footer-links">
          <h4>Quick Links</h4>
          <ul>
            <li><Link to="/">Home</Link></li>
            <li><Link to="/about">About Us</Link></li>
            <li><Link to="/donor">Donate Food</Link></li>
            <li><Link to="/receiver">Receive Food</Link></li>
          </ul>
        </div>

        {/* Safety Section ⭐ */}
        <div className="footer-safety">
          <h4>Safety First ⭐</h4>
          <div className="footer-note clay-inset">
            <ShieldCheck size={20} className="text-secondary" />
            <p>“All donated food is first verified by our food bank hub to ensure human-grade safety before distribution.”</p>
          </div>

        </div>

        {/* Contact Section */}
        <div className="footer-contact">
          <h4>Contact Us</h4>
          <ul className="contact-list">
            <li><MapPin size={16} /> VVIT, Namburu</li>
            <li><Phone size={16} /> +91 7981179306</li>
            <li><Mail size={16} /> aaharsahay26@gmail.com</li>
          </ul>
        </div>
      </div>

      <div className="footer-bottom">
        <p>&copy; {new Date().getFullYear()} Aaharsahay Collective. Made with <Heart size={14} className="text-accent" /> for a Zero Hunger world.</p>
      </div>
    </footer>
  );
};

export default Footer;
