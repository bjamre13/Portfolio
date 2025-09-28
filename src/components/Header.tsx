import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import '../styles/Header.css';

const Header: React.FC = () => {
  const location = useLocation();
  return (
    <header className="site-header">
      <div className="container header-inner">
        <div className="brand">
          <Link to="/"><span className="name">Bhojeshwar Jamre</span></Link>
          <div className="title">Full-Stack Developer</div>
        </div>
        <nav className="nav">
          <Link className={location.pathname==='/'? 'active':''} to="/">Home</Link>
          <Link className={location.pathname==='/about'? 'active':''} to="/about">About</Link>
          <Link className={location.pathname==='/projects'? 'active':''} to="/projects">Projects</Link>
          <Link className={location.pathname==='/skills'? 'active':''} to="/skills">Skills</Link>
          <Link className={location.pathname==='/contact'? 'active':''} to="/contact">Contact</Link>
        </nav>
      </div>
    </header>
  );
};

export default Header;
