import React from 'react';
import { Project } from '../data/projects';
import '../styles/ProjectCard.css';

const ProjectCard: React.FC<{p: Project}> = ({p}) => {
  return (
    <article className="project-card">
      <h3>{p.title}</h3>
      <div className="period">{p.period}</div>
      <p>{p.description}</p>
      <div className="tech">
        {p.tech.map(t => <span key={t} className="tech-chip">{t}</span>)}
      </div>
      <div className="project-links">
        {p.github && <a href={p.github} target="_blank" rel="noreferrer">GitHub</a>}
        {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">Demo</a>}
      </div>
    </article>
  );
};

export default ProjectCard;
