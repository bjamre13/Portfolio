import React from 'react';
import '../styles/Footer.css';

const Footer: React.FC = () => {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <div>© {new Date().getFullYear()} Bhojeshwar Jamre</div>
        <div className="links">
          <a href="https://github.com/bjamre13" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://linkedin.com/in/bhojeshwar-jamre" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="mailto:jamre.bhojeshwar13@gmail.com">Email</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
