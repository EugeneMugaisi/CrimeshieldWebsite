import React, { useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { services } from '../data/services';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import './ServiceDetail.css';

const ServiceDetail = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const service = services.find(s => s.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  if (!service) {
    return (
      <div className="error-page">
        <h2>Service not found</h2>
        <Link to="/" className="btn-primary">Back to Home</Link>
      </div>
    );
  }

  const otherServices = services.filter(s => s.id !== id);

  return (
    <div className="service-detail-page">
      <Navbar />
      
      <div className="service-detail-hero" style={{ backgroundImage: `url(${service.image})` }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <Link to="/" className="back-link">
            <ArrowLeft size={20} /> Back to Home
          </Link>
          <h1 className="service-detail-title">{service.title}</h1>
        </div>
      </div>

      <div className="service-detail-content section-padding">
        <div className="container detail-grid">
          <div className="main-content">
            <div className="service-icon-large">
              {service.icon}
            </div>
            <h2 className="content-title">About this Service</h2>
            <p className="full-description">{service.fullDescription}</p>
            
            <div className="service-features">
              <h3 className="features-title">Why choose our {service.title}?</h3>
              <ul className="features-list">
                <li>Professional and certified security personnel</li>
                <li>Tailored security plans specific to your needs</li>
                <li>Advanced technology and communication systems</li>
                <li>24/7 support and rapid response capabilities</li>
              </ul>
            </div>

            <div className="cta-box">
              <h3>Need {service.title}?</h3>
              <p>Contact our experts today for a customized security plan.</p>
              <Link to="/contact" className="btn-primary">
                Request a Quote
              </Link>
            </div>
          </div>

          <aside className="sidebar">
            <div className="sidebar-box">
              <h3 className="sidebar-title">Other Services</h3>
              <div className="other-services-links">
                {otherServices.map(other => (
                  <Link key={other.id} to={`/service/${other.id}`} className="other-service-item">
                    <span>{other.title}</span>
                    <ChevronRight size={18} />
                  </Link>
                ))}
              </div>
            </div>

            <div className="sidebar-box contact-sidebar">
              <h3 className="sidebar-title">Expert Support</h3>
              <p>Have questions about our security services?</p>
              <a href="tel:+254708003735" className="sidebar-phone">+254 708 003 735</a>
            </div>
          </aside>
        </div>
      </div>
      
      <Footer />
    </div>
  );
};

export default ServiceDetail;
