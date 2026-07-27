import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AlertTriangle, Heart, Leaf, Dog, Recycle, ArrowRight, Users, Utensils, TrendingUp, Globe, Truck, CheckCircle } from 'lucide-react';
import './AboutUs.css';

const AboutUs = () => {
  const [activeFlow, setActiveFlow] = useState(0);

  const foodFlowSteps = [
    {
      icon: '✅',
      title: 'Good Food',
      subtitle: 'Fit for Human Consumption',
      desc: 'Fresh surplus food from restaurants, events, and hotels is collected and distributed to people in need — shelters, orphanages, and low-income families.',
      color: '#22c55e',
      bg: '#ecfdf5',
      lucideIcon: <Heart size={28} />
    },
    {
      icon: '🐕',
      title: 'Animal Feed',
      subtitle: 'Not Fit for Humans',
      desc: 'Food that is safe but past its prime for human consumption is redirected to animal shelters, stray feeding programs, and farms — ensuring nothing is wasted.',
      color: '#f59e0b',
      bg: '#fffbeb',
      lucideIcon: <Dog size={28} />
    },
    {
      icon: '♻️',
      title: 'Decomposition',
      subtitle: 'Not Fit for Animals',
      desc: 'Food waste that cannot be consumed by humans or animals is sent for composting and bio-decomposition, converting it into fertilizer and biogas — completing the cycle.',
      color: '#6366f1',
      bg: '#eef2ff',
      lucideIcon: <Recycle size={28} />
    }
  ];

  const impactStats = [
    { value: '1.3B', label: 'Tonnes of food wasted globally each year', icon: <AlertTriangle size={24} /> },
    { value: '828M', label: 'People suffering from hunger worldwide', icon: <Users size={24} /> },
    { value: '40%', label: 'Of all food produced is never consumed', icon: <Utensils size={24} /> },
    { value: '10%', label: 'Of global greenhouse gases from food waste', icon: <Globe size={24} /> }
  ];

  return (
    <div className="about-page animate-fade-in">
      {/* Hero Section */}
      <div className="page-header">
        <h1 className="page-title">About <span className="text-gradient">Aaharsahay</span></h1>
        <p className="page-subtitle mb-4">
          Aaharsahay means supporting food distribution responsibly and reducing waste.
        </p>
        <p className="page-subtitle">
          We're on a mission to eliminate food waste by connecting surplus food with those who need it most.
        </p>
      </div>

      {/* Section 1: Food Waste Awareness */}
      <section className="about-section">
        <div className="section-badge clay-inset">
          <AlertTriangle size={18} />
          <span>The Problem</span>
        </div>
        <h2 className="section-title">The Global Food Waste Crisis</h2>
        <p className="section-desc">
          Every year, approximately <strong>1.3 billion tonnes</strong> of food is wasted globally — that's
          <strong> one-third</strong> of all food produced for human consumption. Meanwhile, <strong>828 million people</strong> go
          to bed hungry every night. This isn't just a moral failure — it's an environmental catastrophe.
        </p>

        <div className="impact-grid grid grid-cols-4">
          {impactStats.map((stat, i) => (
            <div key={i} className="impact-card clay-card">
              <div className="impact-card-icon">{stat.icon}</div>
              <h3 className="impact-value text-gradient">{stat.value}</h3>
              <p>{stat.label}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 2: Our Solution */}
      <section className="about-section">
        <div className="section-badge clay-inset" style={{ background: '#ecfdf5', color: '#065f46' }}>
          <CheckCircle size={18} />
          <span>Our Solution</span>
        </div>
        <h2 className="section-title">How Aaharsahay Works</h2>
        <p className="section-desc">
          Aaharsahay is a comprehensive platform that bridges the gap between <strong>food donors</strong> (restaurants, events, households),
          <strong> food banks</strong>, <strong>volunteers</strong>, and <strong>receivers</strong> (shelters, communities, individuals in need).
        </p>

        <div className="solution-flow">
          <div className="flow-step clay-card">
            <div className="flow-number">01</div>
            <Utensils size={32} className="flow-icon" />
            <h4>Donors Post</h4>
            <p>Restaurants & events list surplus food with details like quantity, type, and expiry time.</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step clay-card">
            <div className="flow-number">02</div>
            <TrendingUp size={32} className="flow-icon" />
            <h4>Admin Verifies</h4>
            <p>Food bank admins review, accept, and coordinate the logistics of food distribution.</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step clay-card">
            <div className="flow-number">03</div>
            <Truck size={32} className="flow-icon" />
            <h4>Volunteers Deliver</h4>
            <p>Assigned volunteers pick up and deliver food to receivers in their area.</p>
          </div>
          <div className="flow-arrow">→</div>
          <div className="flow-step clay-card">
            <div className="flow-number">04</div>
            <Heart size={32} className="flow-icon" />
            <h4>Communities Receive</h4>
            <p>Receivers get fresh food. Phone contact enables direct communication with donors.</p>
          </div>
        </div>
      </section>

      {/* Section 3: Smart Food Handling Logic ⭐ */}
      <section className="about-section smart-food-section">
        <div className="section-badge clay-inset" style={{ background: '#eef2ff', color: '#4338ca' }}>
          <Leaf size={18} />
          <span>Smart Food Logic ⭐</span>
        </div>
        <h2 className="section-title">Maximum Utilization, Zero Waste</h2>
        <p className="section-desc">
          Our unique <strong>three-tier food handling system</strong> ensures that <strong>no food goes to waste</strong>.
          Every donation is evaluated and directed to its most useful destination — making this an <strong>environmentally responsible solution</strong>.
        </p>

        <div className="food-flow-container">
          <div className="food-flow-tabs">
            {foodFlowSteps.map((step, index) => (
              <button
                key={index}
                className={`food-flow-tab ${activeFlow === index ? 'active' : ''}`}
                onClick={() => setActiveFlow(index)}
                style={activeFlow === index ? { background: step.bg, color: step.color, borderColor: step.color } : {}}
              >
                <span className="tab-emoji">{step.icon}</span>
                <span className="tab-title">{step.title}</span>
              </button>
            ))}
          </div>

          <div className="food-flow-detail clay-card animate-fade-in" key={activeFlow}
            style={{ borderLeft: `6px solid ${foodFlowSteps[activeFlow].color}` }}
          >
            <div className="flow-detail-icon" style={{ background: foodFlowSteps[activeFlow].bg, color: foodFlowSteps[activeFlow].color }}>
              {foodFlowSteps[activeFlow].lucideIcon}
            </div>
            <div className="flow-detail-content">
              <h3>{foodFlowSteps[activeFlow].title}</h3>
              <span className="flow-detail-subtitle">{foodFlowSteps[activeFlow].subtitle}</span>
              <p>{foodFlowSteps[activeFlow].desc}</p>
            </div>
          </div>

          {/* Visual Flow Diagram */}
          <div className="flow-diagram clay-inset">
            <div className="diagram-node good">
              <span>🍲</span>
              <strong>Surplus Food</strong>
            </div>
            <div className="diagram-arrow">▼</div>
            <div className="diagram-check">Quality Check</div>
            <div className="diagram-branches">
              <div className="diagram-branch">
                <div className="diagram-arrow-small">↙</div>
                <div className="diagram-node humans">
                  <span>👨‍👩‍👧‍👦</span>
                  <strong>People</strong>
                  <small>Good food</small>
                </div>
              </div>
              <div className="diagram-branch">
                <div className="diagram-arrow-small">↓</div>
                <div className="diagram-node animals">
                  <span>🐕</span>
                  <strong>Animals</strong>
                  <small>Not for humans</small>
                </div>
              </div>
              <div className="diagram-branch">
                <div className="diagram-arrow-small">↘</div>
                <div className="diagram-node decomp">
                  <span>♻️</span>
                  <strong>Compost</strong>
                  <small>Not for animals</small>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="smart-food-quote clay-card">
          <blockquote>
            "This system not only reduces food waste but ensures maximum utilization by redirecting unused food to animals or decomposition,
            making it an <strong>environmentally responsible solution</strong>."
          </blockquote>
        </div>
      </section>

      {/* CTA */}
      <section className="about-cta clay-card">
        <h2>Ready to Make a Difference?</h2>
        <p>Join thousands of donors, receivers, and volunteers in the fight against food waste.</p>
        <div className="cta-buttons">
          <Link to="/register" className="btn btn-primary">
            Join Now <ArrowRight size={20} />
          </Link>
          <Link to="/donor" className="btn btn-outline">
            Donate Food
          </Link>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;
