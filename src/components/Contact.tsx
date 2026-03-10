import React from 'react';
import { Phone, Mail, ArrowRight } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <section id="solutions" className="solutions-section section-padding">
      <div className="container">
        <div className="solutions-content">
          <h4 className="text-gold" style={{ letterSpacing: '3px', fontWeight: 'bold', marginBottom: '1rem' }}>OUR SOLUTIONS</h4>
          <h2 className="solutions-title">Protect That Which You <span className="text-gold">Value</span> with our Crimeshield Solutions</h2>
          <p className="solutions-description">
            We provide comprehensive, high-end security protocols designed to safeguard your most 
            critical assets, personnel, and operations. Our solutions are tailored to the 
            unique challenges of the modern landscape, ensuring peace of mind through 
            unrivaled expertise and state-of-the-art technology.
          </p>
          
          <div className="solutions-cta-box">
            <div className="cta-buttons">
              <a href="tel:+254708003735" className="btn-primary call-btn">
                <Phone size={20} style={{ marginRight: '10px' }} /> Call Now
              </a>
            </div>
            <div className="cta-info">
              <div className="info-item">
                <Phone size={18} className="text-gold" />
                <span>+254 708 003 735</span>
              </div>
              <div className="info-item">
                <Mail size={18} className="text-gold" />
                <span>info@crimeshieldsecurity.org</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
