import React from 'react';
import projects from '../data/projects';
import ProjectCard from '../components/ProjectCard';
import '../styles/Projects.css';

const Projects: React.FC = () => {
  return (
    <section className="projects container">
      <h2>Selected Projects</h2>
      <div className="projects-grid">
        {projects.map(p => <ProjectCard key={p.id} p={p} />)}
      </div>
    </section>
  );
};

export default Projects;
