import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { ArrowRight, Utensils, Users, LayoutDashboard, Heart, ShieldCheck, Zap, TrendingUp, Award, Globe, LogIn, UserPlus } from 'lucide-react';
import './Home.css';

const ImpactCounter = ({ target, label, prefix = "", suffix = "" }) => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [target]);

  return (
    <div className="impact-counter">
      <h2 className="text-gradient">{prefix}{count.toLocaleString()}{suffix}</h2>
      <p>{label}</p>
    </div>
  );
};

const Home = ({ donations }) => {
  const { currentUser, userIntent } = useAuth();
  const [activeStep, setActiveStep] = useState(0);
  const availableCount = donations ? donations.filter(d => d.status === 'Available').length : 2;

  const processSteps = [
    {
      id: "01",
      title: "Donors Post",
      desc: "Restaurants & Events list surplus food items instantly.",
      icon: <Utensils size={24} />,
      details: "Our smart AI categorizes items based on shelf-life and dietary needs."
    },
    {
      id: "02",
      title: "Banks Verify",
      desc: "Local hubs coordinate logistics and safety checks.",
      icon: <ShieldCheck size={24} />,
      details: "Quality control is maintained through a network of certified volunteers."
    },
    {
      id: "03",
      title: "NGOs Receive",
      desc: "Food is delivered to communities in need within 2 hours.",
      icon: <Heart size={24} />,
      details: "Final mile delivery powered by real-time route optimization."
    }
  ];

  return (
    <div className="home-page animate-fade-in">
      {/* Hero Section */}
      <section className="hero-section clay-card">
        <div className="hero-content">
          <div className="hero-tag animate-pulse">#UltimateAaharsahay</div>
          {currentUser ? (
            <>
              <h1 className="page-title">
                Welcome back, <br />
                <span className="text-gradient">{currentUser.name}!</span>
              </h1>
              <p className="hero-subtitle">
                {userIntent === 'donor'
                  ? 'Your contributions are the lifeblood of this community. Ready to share surplus today?'
                  : userIntent === 'receiver'
                    ? 'Access healthy, verified meals from our community hubs. One request away from help.'
                    : 'Feeding People, Not Landfills. The world\'s most advanced platform for surplus food redirection.'}
              </p>
            </>
          ) : (
            <>
              <h1 className="page-title">Feeding People,<br /><span className="text-gradient">Not Landfills.</span></h1>
              <p className="hero-subtitle">The world's most advanced platform for surplus food redirection. Secure, real-time, and impactful.</p>
            </>
          )}
          <div className="hero-buttons">
            {currentUser ? (
              <>
                {userIntent === 'donor' ? (
                  <>
                    <Link to="/donor" className="btn btn-primary">
                      Donate Surplus Food <ArrowRight size={20} />
                    </Link>
                    <Link to="/track-donation" className="btn btn-outline">
                      Track Your Donations
                    </Link>
                  </>
                ) : userIntent === 'receiver' ? (
                  <>
                    <Link to="/receiver" className="btn btn-primary">
                      Browse {availableCount} Meals <ArrowRight size={20} />
                    </Link>
                    <Link to="/track-request" className="btn btn-outline">
                      Track My Requests
                    </Link>
                  </>
                ) : (
                  <Link to="/login" className="btn btn-primary">
                    Select Your Goal <ArrowRight size={20} />
                  </Link>
                )}
              </>
            ) : (
              <>
                <Link to="/login" className="btn btn-primary">
                  <LogIn size={20} /> Login to Get Started
                </Link>
                <Link to="/register" className="btn btn-outline">
                  <UserPlus size={20} /> Create Account
                </Link>
              </>
            )}
          </div>
        </div>
        <div className="hero-visual">
          <div className="image-stack">
            <img
              src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&q=80&w=600"
              alt="Community Helping"
              className="stack-img img-1 clay-card"
            />
            <img
              src="https://images.unsplash.com/photo-1593113598332-cd288d649433?auto=format&fit=crop&q=80&w=400"
              alt="Food Donation"
              className="stack-img img-2 clay-card"
            />
          </div>
        </div>
      </section>

      {/* Ultimate Stats */}
      <div className="impact-banner grid grid-cols-3">
        <div className="stat-box clay-card">
          <div className="stat-icon-bg bg-soft-blue"><TrendingUp size={24} /></div>
          <ImpactCounter target={11000} label="Meals Saved" suffix="+" />
        </div>
        <div className="stat-box clay-card">
          <div className="stat-icon-bg bg-soft-green"><Award size={24} /></div>
          <ImpactCounter target={450} label="Certified Partners" />
        </div>
        <div className="stat-box clay-card">
          <div className="stat-icon-bg bg-soft-red"><Globe size={24} /></div>
          <ImpactCounter target={25} label="Tons of CO2 Offset" suffix="t" />
        </div>
      </div>

      {/* Interactive Process */}
      <section className="process-section mt-4">
        <h2 className="section-title">The Master Workflow</h2>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <div
              key={step.id}
              className={`process-card clay-card ${activeStep === index ? 'active' : ''}`}
              onClick={() => setActiveStep(index)}
            >
              <div className="step-badge">{step.id}</div>
              <div className="step-icon-main">{step.icon}</div>
              <h3>{step.title}</h3>
              <p>{step.desc}</p>
              {activeStep === index && (
                <div className="step-details animate-fade-in">
                  <p>{step.details}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Ultimate Trust Section */}
      {/* Final Impression Section */}
      <section className="final-impression mt-8 mb-8 animate-fade-in">
        <div className="clay-card p-10 text-center" style={{ background: '#eaf5eb', border: '1px solid #cce3d0' }}>
          <ShieldCheck size={48} className="mx-auto mb-4 text-primary" />
          <h2 className="section-title mb-4">The Safety Standard</h2>
          <p className="text-xl font-bold text-secondary mb-6">
            “This system ensures food safety by routing all donations through food banks before distribution and provides complete transparency through tracking for both donors and receivers.”
          </p>
          <div className="flex justify-center flex-wrap mt-8" style={{ gap: '24px' }}>
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              <span style={{ backgroundColor: '#dcfce7', color: '#166534', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.05em' }}>VERIFIED</span>
              <p className="text-sm" style={{ color: '#4b5563' }}>Safe for Humans</p>
            </div>
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              <span style={{ backgroundColor: '#ffedd5', color: '#9a3412', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.05em' }}>REDIRECTED</span>
              <p className="text-sm" style={{ color: '#4b5563' }}>Animal Feeding 🐕</p>
            </div>
            <div className="flex flex-col items-center" style={{ gap: '12px' }}>
              <span style={{ backgroundColor: '#f5ebe0', color: '#5c4033', padding: '6px 16px', borderRadius: '999px', fontSize: '14px', fontWeight: 'bold', letterSpacing: '0.05em' }}>COMPOST</span>
              <p className="text-sm" style={{ color: '#4b5563' }}>Decomposition ♻️</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
