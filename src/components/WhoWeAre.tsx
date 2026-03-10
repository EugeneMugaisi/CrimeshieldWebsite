import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Play } from 'lucide-react';
import './WhoWeAre.css';

// Import slideshow images
import slide1 from '../assets/Images/1.jpg';
import slide2 from '../assets/Images/13.jpg';
import slide3 from '../assets/Images/10.jpg';

const WhoWeAre = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const slides = [slide1, slide2, slide3];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000); // Change image every 5 seconds
    return () => clearInterval(timer);
  }, [slides.length]);

  return (
    <section className="who-we-are">
      {slides.map((slide, index) => (
        <div 
          key={index}
          className={`who-we-are-bg ${index === currentSlide ? 'active' : ''}`}
          style={{ backgroundImage: `url(${slide})` }}
        ></div>
      ))}
      <div className="who-we-are-overlay"></div>
      <div className="who-we-are-content container">
        <div className="video-cta">
          <a 
            href="https://www.youtube.com/@CrimeshieldSecurityPodcast" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="play-btn-wrapper"
          >
            <div className="play-btn-container">
              <div className="ripple"></div>
              <div className="ripple"></div>
              <div className="ripple"></div>
              <div className="play-btn">
                <Play size={32} fill="currentColor" />
              </div>
            </div>
            <span className="play-btn-text">Find Out More About Security</span>
          </a>
        </div>

        <div className="who-we-are-info">
          <h4 className="text-gold" style={{ letterSpacing: '2px', marginBottom: '0.5rem', fontWeight: 'bold' }}>OUR HISTORY</h4>
          <h2 className="section-title">GET TO <span className="text-gold">KNOW US</span></h2>
          <p>
            At Crimeshield Security, we are more than just a security provider. We are a team 
            of dedicated professionals committed to creating a safer environment for our 
            clients. With deep roots in Kenya and a global perspective on security 
            excellence, we bring unmatched expertise to every mission.
          </p>
          <Link to="/about" className="btn-primary">Learn More About Us</Link>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;
