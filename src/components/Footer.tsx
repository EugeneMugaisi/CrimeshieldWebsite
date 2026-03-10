import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Instagram, Linkedin, Phone, Mail, MapPin } from 'lucide-react';
import { services } from '../data/services';
import logo from '../assets/cssl-logo.png';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-brand">
            <div className="logo">
              <img src={logo} alt="Crimeshield Security Logo" className="logo-img" />
              <span className="logo-text">
                CRIMESHIELD <span className="text-gold">SECURITY</span>
              </span>
            </div>
            <p className="footer-desc">
              Your elite security partner in Kenya, providing professional 
              protection services since 2019.
            </p>
            <div className="social-links">
              <a href="https://www.facebook.com/Mungumbele20/" target="_blank" rel="noopener noreferrer" className="social-link"><Facebook size={20} /></a>
              <a href="https://x.com/Crimeshield_Ltd" target="_blank" rel="noopener noreferrer" className="social-link"><Twitter size={20} /></a>
              <a href="https://www.instagram.com/crimeshieldsecurityltd/?hl=en" target="_blank" rel="noopener noreferrer" className="social-link"><Instagram size={20} /></a>
              <a href="https://ke.linkedin.com/company/crime-shield-security-ltd" target="_blank" rel="noopener noreferrer" className="social-link"><Linkedin size={20} /></a>
            </div>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Quick Links</h4>
            <ul>
              <li><Link to="/">Home</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>
          
          <div className="footer-links">
            <h4 className="footer-title">Our Services</h4>
            <ul>
              {services.slice(0, 5).map(service => (
                <li key={service.id}>
                  <Link to={`/service/${service.id}`}>{service.title}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="footer-links">
            <h4 className="footer-title">Contact Us</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={16} className="text-gold" />
                <span>+254 708 003 735</span>
              </li>
              <li>
                <Mail size={16} className="text-gold" />
                <span>info@crimeshieldsecurity.org</span>
              </li>
              <li>
                <MapPin size={16} className="text-gold" />
                <span>Nairobi, Kenya</span>
              </li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Crimeshield Security. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
