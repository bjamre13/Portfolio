import React from 'react';
import '../styles/SkillBar.css';

const SkillBar: React.FC<{name: string, level: number}> = ({name, level}) => {
  const pct = Math.min(100, Math.max(0, level));
  return (
    <div className="skill-row">
      <div className="skill-name">{name}</div>
      <div className="skill-bar">
        <div className="skill-fill" style={{width: `${pct}%`}} />
      </div>
    </div>
  );
};

export default SkillBar;
