import React, { useEffect } from 'react';
import Navbar from '../components/Navbar';
import Footer from '../components/Footer';
import About from '../components/About';
import DirectorMessage from '../components/DirectorMessage';
import FAQ from '../components/FAQ';
import Awards from '../components/Awards';
import AboutHeroImg from '../assets/Images/10.jpg';
import { Shield, Target, Eye, Award, Lock, Briefcase } from 'lucide-react';
import './AboutPage.css';

const AboutPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const values = [
    {
      icon: <Shield size={40} />,
      title: 'Integrity',
      description: 'We maintain the highest standards of professional ethics and honesty in all our dealings.'
    },
    {
      icon: <Briefcase size={40} />,
      title: 'Professionalism',
      description: 'Our team demonstrates superior competence and conduct in every security operation.'
    },
    {
      icon: <Lock size={40} />,
      title: 'Confidentiality',
      description: 'We protect our clients\' privacy and sensitive information with absolute discretion.'
    },
    {
      icon: <Eye size={40} />,
      title: 'Excellence',
      description: 'We strive for perfection in every operation, ensuring the highest level of protection.'
    }
  ];

  return (
    <div className="about-page">
      <Navbar />
      
      <div className="about-hero" style={{ backgroundImage: `url(${AboutHeroImg})` }}>
        <div className="hero-overlay"></div>
        <div className="container">
          <h1 className="about-page-title">About <span className="text-gold">Crimeshield</span></h1>
          <p className="about-page-subtitle">Leading the way in professional security services across Kenya since 2019.</p>
        </div>
      </div>

      <div className="about-page-content">
        <About isPage={true} /> {/* Use the specialized about page introduction */}
        
        <section className="our-values section-padding">
          <div className="container">
            <div className="section-header">
              <h2 className="section-title">Our Core <span className="text-gold">Values</span></h2>
              <p className="section-subtitle">The principles that guide every mission we undertake.</p>
            </div>
            <div className="values-grid">
              {values.map((value, index) => (
                <div key={index} className="value-card">
                  <div className="value-icon">{value.icon}</div>
                  <h3 className="value-title">{value.title}</h3>
                  <p className="value-description">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="mission-vision section-padding">
          <div className="container m-v-grid">
            <div className="m-v-card">
              <h2 className="section-title">Our <span className="text-gold">Mission</span></h2>
              <p>To provide protection and security to our clients through a personalized service custom-made to their specific needs ultimately the safety and security of the client’s staﬀ, premises, assets and the general public is our highest priority.</p>
            </div>
            <div className="m-v-card">
              <h2 className="section-title">Our <span className="text-gold">Vision</span></h2>
              <p>A leading professional security firm in the industry by exceeding our customers’ expectations and creating client-agency working partnerships, while valuing each and every employee.</p>
            </div>
          </div>
        </section>

        <DirectorMessage />
        <FAQ />
      </div>

      <Awards showOnlyLogos={true} />
      <Footer />
    </div>
  );
};

export default AboutPage;
