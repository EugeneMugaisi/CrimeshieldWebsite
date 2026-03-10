import React from 'react';
import { Award, Trophy, Medal } from 'lucide-react';
import './Awards.css';

// Import logos
import AFCLogo from '../assets/logos/AFC_Leopards.png';
import BxLogo from '../assets/logos/BxQuYDbCYAAzxvF.jpg';
import CAFLogo from '../assets/logos/Confederation_of_African_Football_logo.svg.png';
import KDFLogo from '../assets/logos/Emblem_of_the_Kenya_Defence_Forces.svg';
import Game7Logo from '../assets/logos/GAME-7-PNG.png';
import KWSLogo from '../assets/logos/KWS-White.png';
import NAFLogo from '../assets/logos/Nigerian_Air_Force_emblem.svg';
import NPSLogo from '../assets/logos/npslogo.jpg';
import PartnerLogo from '../assets/logos/qnaraeiesenvxptlwkzr.avif';

interface AwardsProps {
  showOnlyLogos?: boolean;
}

const Awards: React.FC<AwardsProps> = ({ showOnlyLogos = false }) => {
  const awardsList = [
    {
      year: '2025',
      title: 'Outstanding Contract Security Director',
      org: 'Outstanding Security Performance Awards (OSPAs)',
      icon: <Trophy size={48} />
    },
    {
      year: '2025',
      title: 'Outstanding New Security Product Kenya',
      org: 'Outstanding Security Performance Awards (OSPAs)',
      icon: <Award size={48} />
    },
    {
      year: '2023',
      title: 'Top VIP Protection Services Providers',
      org: 'TOP STAR BRAND AWARDS',
      icon: <Medal size={48} />
    }
  ];

  const logos = [
    { src: AFCLogo, hasBg: false },
    { src: BxLogo, hasBg: true },
    { src: CAFLogo, hasBg: false },
    { src: KDFLogo, hasBg: false },
    { src: Game7Logo, hasBg: false },
    { src: KWSLogo, hasBg: false },
    { src: NAFLogo, hasBg: false },
    { src: NPSLogo, hasBg: true },
    { src: PartnerLogo, hasBg: true }
  ];

  return (
    <section className="awards-section section-padding">
      {!showOnlyLogos && <div className="awards-bg-text">EXCELLENCE</div>}
      <div className="container">
        {!showOnlyLogos && (
          <>
            <div className="section-header" style={{ textAlign: 'center', marginBottom: '4rem' }}>
              <h4 className="text-gold" style={{ letterSpacing: '3px', fontWeight: 'bold', marginBottom: '1rem' }}>RECOGNITION</h4>
              <h2 className="section-title">AWARDS & <span className="text-gold">ACCOLADES</span></h2>
              <p className="section-subtitle">Celebrating our commitment to excellence and innovation in the security industry.</p>
            </div>

            <div className="awards-grid">
              {awardsList.map((award, index) => (
                <div key={index} className="award-card">
                  <div className="award-icon-wrapper">
                    {award.icon}
                  </div>
                  <span className="award-year">{award.year}</span>
                  <h3 className="award-title">{award.title}</h3>
                  <p className="award-organization">{award.org}</p>
                </div>
              ))}
            </div>
          </>
        )}

        <div className="brand-slideshow" style={showOnlyLogos ? { marginTop: 0, borderTop: 'none', paddingTop: 0 } : {}}>
          <h5 className="brand-title">Trusted by leading organizations</h5>
          <div className="marquee">
            <div className="marquee-content">
              {logos.map((logo, index) => (
                <img 
                  key={index} 
                  src={logo.src} 
                  alt="Partner Logo" 
                  className={`brand-logo ${logo.hasBg ? 'logo-with-bg' : ''}`} 
                />
              ))}
            </div>
            {/* Duplicated for seamless loop */}
            <div className="marquee-content" aria-hidden="true">
              {logos.map((logo, index) => (
                <img 
                  key={`dup-${index}`} 
                  src={logo.src} 
                  alt="Partner Logo" 
                  className={`brand-logo ${logo.hasBg ? 'logo-with-bg' : ''}`} 
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Awards;
