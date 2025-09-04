import React from 'react';
import '../styles/Footer.css';

const Footer = () => {
  return (
    <footer className="footer py-4">
      <div className="container">
        <div className="row align-items-center justify-content-center text-center">
          <div className="col-12">
            <p className="footer-copyright mb-0">
              © 2025 All Rights Reserved | Designed & Developed by 
              <a 
                href="https://www.linkedin.com/in/bhavana-valluri-926293276/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="footer-name"
              >
                Bhavana
              </a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
