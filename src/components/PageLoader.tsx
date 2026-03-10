import React, { useState, useEffect } from 'react';
import './PageLoader.css';
import logo from '../assets/cssl-logo.png';

const PageLoader = () => {
  return (
    <div className="page-loader">
      <div className="loader-content">
        <div className="loader-logo-wrapper">
          <img src={logo} alt="Loading..." className="loader-logo" />
          <div className="loader-circle"></div>
        </div>
        <div className="loader-bar">
          <div className="loader-progress"></div>
        </div>
        <span className="loader-text">CRIMESHIELD SECURITY</span>
      </div>
    </div>
  );
};

export default PageLoader;
