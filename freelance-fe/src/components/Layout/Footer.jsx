import React from 'react';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <h4>About</h4>
            <p>A decentralized freelance platform powered by Web3 technology.</p>
          </div>
          <div className="footer-section">
            <h4>Links</h4>
            <ul>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>About Us</button></li>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>Terms & Conditions</button></li>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>Privacy Policy</button></li>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>Support</button></li>
            </ul>
          </div>
          <div className="footer-section">
            <h4>Social</h4>
            <ul>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>Twitter</button></li>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>Discord</button></li>
              <li><button onClick={() => {}} style={{ background: 'none', border: 'none', color: 'white', cursor: 'pointer', textDecoration: 'none', opacity: 0.8, padding: 0, fontSize: 'inherit' }}>GitHub</button></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p>&copy; {currentYear} Freelance Platform. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
