import React from 'react';
import './footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>Khan Academy</h4>
            <p>Free world-class education for anyone, anywhere.</p>
          </div>
          
          <div className="footer-section">
            <h4>Subjects</h4>
            <ul>
              <li>Math</li>
              <li>Science</li>
              <li>Economics</li>
              <li>History</li>
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>About</h4>
            <ul>
              <li>Our mission</li>
              <li>Our team</li>
              <li>Careers</li>
              <li>Contact</li>
            </ul>
          </div>
        </div>
        
        <div className="footer-bottom">
          <p>&copy; 2024 Khan Academy. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;