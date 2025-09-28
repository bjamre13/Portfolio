import React from 'react';
import '../styles/About.css';

const About: React.FC = () => {
  return (
    <section className="about container">
      <h2>About Me</h2>
      <p>
        Hi, I’m <span className="accent">Bhojeshwar Jamre</span> — a passionate
        Full-Stack Developer skilled in Java, Spring Boot, React, and building
        scalable applications.
      </p>

      <h3>Coding Profiles</h3>
      <ul className="coding-profiles">
        <li>
          <a
            href="https://leetcode.com/u/bjamre13"
            target="_blank"
            rel="noopener noreferrer"
          >
            🟠 LeetCode
          </a>
        </li>
        <li>
          <a
            href="https://www.codechef.com/users/bjamre13"
            target="_blank"
            rel="noopener noreferrer"
          >
            🍴 CodeChef
          </a>
        </li>
        <li>
          <a
            href="https://www.hackerrank.com/profile/bjamre13"
            target="_blank"
            rel="noopener noreferrer"
          >
            💻 HackerRank
          </a>
        </li>
      </ul>

      <h3>Education</h3>
      <ul>
        <li><strong>B.Tech — CSE</strong>, Sreenidhi Institute of Science and Technology (2021–2025) — CGPA: 8.93</li>
        <li><strong>Intermediate — MPC</strong>, Narayana Junior College — Marks: 977/1000</li>
      </ul>
    </section>
  );
};

export default About;
