import React from 'react';
import SkillBar from '../components/SkillBar';
import '../styles/Skills.css';

const skills = [
  {name: 'Java', level: 90},
  {name: 'Spring Boot', level: 85},
  {name: 'React', level: 88},
  {name: 'TypeScript', level: 80},
  {name: 'Python', level: 75},
  {name: 'MySQL', level: 70}
];

const Skills: React.FC = () => {
  return (
    <section className="skills container">
    {/* //   <h2>Skills</h2>
    //   <div className="skills-grid">
    //     {skills.map(s => <SkillBar key={s.name} name={s.name} level={s.level} />)}
    //   </div>
    // </section> */}
    {/* // <section className="skills-grid"> */}
      {skills.map((skill) => (
        <div className="skill-row" key={skill.name}>
          <div className="skill-name">
            {skill.name}
            <span className="skill-percent">{skill.level}%</span>
          </div>
          <div className="skill-bar">
            <div
              className="skill-fill"
              style={{ width: `${skill.level}%` }}
            ></div>
          </div>
        </div>
      ))}
    </section>
  );
};

export default Skills;
