import React from 'react';
import { Link } from 'react-router-dom';
import { services } from '../data/services';
import './Services.css';

const Services = () => {
  return (
    <section id="services" className="services section-padding">
      <div className="container">
        <div className="section-header">
          <h2 className="section-title">Our <span className="text-gold">Services</span></h2>
          <p className="section-subtitle">
            We offer a wide range of security solutions tailored to meet the specific 
            needs of our clients in Kenya and beyond.
          </p>
        </div>
        
        <div className="services-grid">
          {services.map((service) => (
            <div key={service.id} className="service-card">
              <div className="service-icon">
                {service.icon}
              </div>
              <h3 className="service-title">{service.title}</h3>
              <p className="service-description">{service.shortDescription}</p>
              <div className="service-actions">
                <Link to={`/service/${service.id}`} className="service-link">Details</Link>
                <Link to="/contact" className="service-link">Inquire</Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
