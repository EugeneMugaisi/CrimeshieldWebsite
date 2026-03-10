import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, X, Sun, Moon } from 'lucide-react';
import { useTheme } from '../context/ThemeContext';
import logo from '../assets/cssl-logo.png';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.startsWith('#') && location.pathname !== '/') {
      e.preventDefault();
      navigate('/' + href);
    } else if (href.startsWith('#')) {
      setIsOpen(false);
    }
  };

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '/services' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className={`navbar ${isScrolled ? 'navbar-scrolled' : 'navbar-default'}`}>
      <div className="container nav-container">
        <Link to="/" className="logo">
          <img src={logo} alt="Crimeshield Security Logo" className="logo-img" />
          <span className="logo-text">
            CRIMESHIELD <span className="text-gold">SECURITY</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="nav-links">
          {navLinks.map((link) => (
            link.href.startsWith('#') ? (
              <a 
                key={link.name} 
                href={link.href} 
                className="nav-link"
                onClick={(e) => handleNavClick(e, link.href)}
              >
                {link.name}
              </a>
            ) : (
              <Link key={link.name} to={link.href} className="nav-link">
                {link.name}
              </Link>
            )
          ))}
          
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
          </button>

          <Link to="/contact" className="btn-primary">
            Get a Quote
          </Link>
        </div>

        {/* Mobile Toggle */}
        <div className="mobile-actions">
          <button onClick={toggleTheme} className="theme-toggle" aria-label="Toggle theme">
            {theme === 'light' ? <Moon size={24} /> : <Sun size={24} />}
          </button>
          <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      <div className={`mobile-menu ${isOpen ? 'open' : ''}`}>
        {navLinks.map((link) => (
          link.href.startsWith('#') ? (
            <a 
              key={link.name} 
              href={link.href} 
              className="nav-link" 
              onClick={(e) => handleNavClick(e, link.href)}
            >
              {link.name}
            </a>
          ) : (
            <Link 
              key={link.name} 
              to={link.href} 
              className="nav-link" 
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          )
        ))}
        <Link 
          to="/contact" 
          className="btn-primary" 
          onClick={() => setIsOpen(false)}
        >
          Get a Quote
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
