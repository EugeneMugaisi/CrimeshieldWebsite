import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import { services } from '../data/services';
import './ServicesPage.css';

const ServicesPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <div className="services-page">
      <Navbar />
      
      <div className="services-hero">
        <div className="hero-overlay"></div>
        <div className="container">
          <h1 className="services-page-title">OUR <span className="text-gold">SERVICES</span></h1>
          <p className="services-page-subtitle">Expert security solutions tailored for every unique challenge.</p>
        </div>
      </div>

      <section className="services-grid-section section-padding">
        <div className="container">
          <div className="services-grid-header">
            <div className="header-left">
              <h2 className="grid-main-title">SMART SECURITY SERVICE FOR YOUR <span className="text-gold">LIVE SAFETY</span></h2>
            </div>
            <div className="header-right">
              <p className="grid-desc">
                Crimeshield has successfully completed 6 years in private security industry. 
                Due to its professionalism, hard work and high ethical standard, 
                we have been able to attain excellence in every mission.
              </p>
            </div>
          </div>

          <div className="services-visual-grid">
            {services.map((service) => (
              <Link to={`/service/${service.id}`} key={service.id} className="visual-service-card">
                <div className="card-image-wrapper">
                  <img src={service.image} alt={service.title} className="card-image" />
                  <div className="card-overlay"></div>
                </div>
                <div className="card-footer">
                  <span className="card-title">{service.title}</span>
                  <ArrowRight size={20} className="card-arrow" />
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default ServicesPage;
