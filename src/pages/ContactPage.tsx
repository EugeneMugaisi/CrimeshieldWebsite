import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import Contact from '../components/Contact';
import './ContactPage.css';

const ContactPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="contact-page">
      <Navbar />
      <div className="contact-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <h1 className="contact-page-title">Contact <span className="text-gold">Us</span></h1>
          <p className="contact-page-subtitle">We are here to help you with your security needs. Get in touch with our experts today.</p>
        </div>
      </div>
      <div className="contact-wrapper">
        <Contact />
      </div>
      <Footer />
    </div>
  );
};

export default ContactPage;
