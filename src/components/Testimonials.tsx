import React from 'react';
import { Quote } from 'lucide-react';
import './Testimonials.css';

const Testimonials = () => {
  const testimonials = [
    {
      id: 1,
      text: "Crimeshield Security has been instrumental in safeguarding our regional operations. Their professional approach to VIP protection and risk assessment is unparalleled in the industry.",
      author: "Robert Lai",
      position: "Chairman",
      company: "Mombasa Rugby"
    },
    {
      id: 2,
      text: "The rapid response and technical expertise provided by their team during a critical security breach saved us from significant loss. They are truly the gold standard in security.",
      author: "George Muga",
      position: "Security Manager",
      company: "Mercure & Pullman Hotel"
    }
  ];

  return (
    <section className="testimonials section-padding">
      <div className="container">
        <div className="section-header center">
          <h4 className="text-gold" style={{ letterSpacing: '3px', fontWeight: 'bold', marginBottom: '1rem' }}>TESTIMONIALS</h4>
          <h2 className="section-title">Loves from <span className="text-gold">Special Clients</span></h2>
          <p className="section-subtitle">
            We take pride in the trust our clients place in us. Here's what some of our 
            esteemed partners have to say about our commitment to their security.
          </p>
        </div>

        <div className="testimonials-grid">
          {testimonials.map((t) => (
            <div key={t.id} className="testimonial-card">
              <div className="quote-icon">
                <Quote size={40} />
              </div>
              <p className="testimonial-text">"{t.text}"</p>
              <div className="testimonial-author">
                <div className="author-info">
                  <h4 className="author-name">{t.author}</h4>
                  <p className="author-meta">{t.position} | {t.company}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
