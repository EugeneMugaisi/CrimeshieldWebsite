import React from 'react';
import { Quote } from 'lucide-react';
import './DirectorMessage.css';
import directorImg from '../assets/Images/IMG_9647.jpg';

const DirectorMessage = () => {
  return (
    <section className="director-section">
      <div className="container director-container">
        <div className="director-image-wrapper">
          <img src={directorImg} alt="Director" className="director-image" />
        </div>
        <div className="director-content">
          <h4 className="text-gold" style={{ letterSpacing: '2px', fontWeight: 'bold', fontSize: '0.8rem', marginBottom: '0.5rem' }}>DIRECTOR'S MESSAGE</h4>
          <div className="director-quote">
            <p>
              "At Crimeshield Security, our foundation is built on the unwavering belief that 
              everyone deserves to feel safe. We don't just provide security services; we build 
              partnerships based on trust, excellence, and a shared commitment to 
              safeguarding what matters most to you."
            </p>
          </div>
          <div className="director-name-plate">
            <h3 className="director-name">Kingsley Litali</h3>
            <p className="director-title">Managing Director</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DirectorMessage;
