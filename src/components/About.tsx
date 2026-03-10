import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle, ArrowRight, Target } from 'lucide-react';
import './About.css';
import AboutImage from '../assets/Images/1.jpg';

interface AboutProps {
  isPage?: boolean;
}

const About: React.FC<AboutProps> = ({ isPage = false }) => {
  const highlights = [
    'Highly trained former military & police personnel',
    'Real-time coordination via Mobile Command Centers',
    'Deep understanding of the Kenyan security landscape',
    'State-of-the-art surveillance technology',
    '24/7 rapid response capabilities',
    'Custom-tailored security protocols'
  ];

  const miniServices = [
    'Executive Protection',
    'Event Security',
    'Manned Guarding'
  ];

  return (
    <section id="about" className={`about section-padding ${isPage ? 'about-page-version' : ''}`}>
      <div className="container about-container">
        <div className="about-image">
          <img 
            src={AboutImage} 
            alt="Security Team" 
          />
          {!isPage && (
            <div className="about-experience">
              <span className="exp-years">6+</span>
              <span className="exp-text">Years of Excellence</span>
            </div>
          )}
        </div>
        
        <div className="about-content">
          {isPage ? (
            <>
              <h2 className="section-title">HELLO! <span className="text-gold">HERE WE ARE-</span></h2>
              <p className="about-description gold-text-intro">
                Crimeshield Security is a premier, locally-rooted security powerhouse delivering 
                international-grade protection.
              </p>
              
              <div className="mini-services-list">
                {miniServices.map((service, index) => (
                  <div key={index} className="mini-service-item">
                    <Target className="text-gold" size={18} />
                    <span>{service}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/services" className="btn-outline-small" style={{ marginTop: '1rem' }}>
                Check All Services <ArrowRight size={16} />
              </Link>
            </>
          ) : (
            <>
              <h2 className="section-title">The <span className="text-gold">Crimeshield Edge</span></h2>
              <p className="about-description">
                Crimeshield Security isn't just another security firm; we are a locally-rooted 
                powerhouse with international standards. Founded on the principles of 
                integrity, vigilance, and excellence, we protect what matters most.
              </p>
              
              <div className="about-highlights">
                {highlights.map((item, index) => (
                  <div key={index} className="highlight-item">
                    <CheckCircle className="text-gold" size={20} />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
              
              <Link to="/contact" className="btn-primary">Get in Touch</Link>
            </>
          )}
        </div>
      </div>
    </section>
  );
};

export default About;
