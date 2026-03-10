import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCountUp } from '../hooks/useCountUp';
import './Hero.css';

import HeroImage from '../assets/Images/IMG_0332-2.jpg';

const Hero = () => {
  const yearsExp = useCountUp(6);
  const eventsSecured = useCountUp(500);
  const reliability = useCountUp(100);

  return (
    <section id="home" className="hero" style={{ backgroundImage: `url(${HeroImage})` }}>
      <div className="hero-overlay"></div>
      <div className="container hero-content">
        <h4 className="hero-subtitle">Premium Security Services Provider in Kenya</h4>
        <h1 className="hero-title">
          SAFETY, SECURITY, <br />
          <span className="text-gold">AND SERVICE</span>
        </h1>
        <p className="hero-description">
          Crimeshield Security provides industry-leading protection for individuals, 
          events, and assets. From executive protection to mobile command centers, 
          we are your shield in an uncertain world.
        </p>
        <div className="hero-btns">
          <Link to="/services" className="btn-primary">
            Explore Services <ArrowRight size={18} style={{ marginLeft: '8px', verticalAlign: 'middle' }} />
          </Link>
          <Link to="/contact" className="btn-outline">
            Consultation
          </Link>
        </div>
      </div>
      
      <div className="hero-stats">
        <div className="stat-item">
          <span className="stat-number">{yearsExp}+</span>
          <span className="stat-label">Years Exp</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{eventsSecured}+</span>
          <span className="stat-label">Events Secured</span>
        </div>
        <div className="stat-item">
          <span className="stat-number">{reliability}%</span>
          <span className="stat-label">Reliability</span>
        </div>
      </div>
    </section>
  );
};

export default Hero;
