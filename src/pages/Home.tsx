import React from 'react';
import '../styles/Home.css';
import { motion } from 'framer-motion';
import { useContext } from "react";
// import { ThemeContext } from '../data/ThemeContext';

const Home: React.FC = () => {
  return (
    <section className="hero container">
      <motion.div
        className="hero-left"
        initial={{ opacity: 0, x: -50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <h1>Hi, I’m <span className="accent">Bhojeshwar Jamre</span></h1>
        <h2>Full-Stack Developer — Java | Spring Boot | React</h2>
        <p className="lead">
          I build scalable full-stack applications and AI-driven systems. Welcome to my portfolio.
        </p>
        <div className="cta">
          <a className="btn" href="/resume.pdf" download>Download Resume</a>
          <a className="btn btn-outline" href="/projects">View Projects</a>
        </div>
      </motion.div>

      <motion.div
        className="hero-right"
        initial={{ opacity: 0, x: 50 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.6 }}
      >
        <img src="/pofile.jpg" alt="Bhojeshwar Jamre" className="profile-pic" />
        <div className="card bio-card">
          <h3>Infosys — SET Intern</h3>
          <p>Jan 2025 – May 2025</p>
          <p>
            Worked on backend services (Java, Spring Boot) and interactive frontends using React + TypeScript.
          </p>
        </div>
      </motion.div>
    </section>
  );
};

export default Home;
