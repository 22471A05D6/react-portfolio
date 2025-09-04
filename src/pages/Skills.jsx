import React from 'react';
import { 
  SiHtml5, 
  SiCss3, 
  SiJavascript, 
  SiBootstrap, 
  SiReact, 
  SiAngular,
  SiNodedotjs,
  SiExpress,
  SiPython,
  SiMongodb,
  SiGit,
  SiSqlite,
  SiKotlin
} from 'react-icons/si';
import { GrOracle, GrMysql } from 'react-icons/gr';
import '../styles/Skills.css';

const Skills = () => {
  const frontendSkills = [
    { name: 'HTML5', icon: SiHtml5, color: '#E44D26' },
    { name: 'CSS3', icon: SiCss3, color: '#264DE4' },
    { name: 'JavaScript', icon: SiJavascript, color: '#F7DF1E' },
    { name: 'Bootstrap', icon: SiBootstrap, color: '#7952B3' },
    { name: 'React.js', icon: SiReact, color: '#61DAFB' },
    { name: 'Angular', icon: SiAngular, color: '#DD0031' }
  ];

  const backendSkills = [
    { name: 'Node.js', icon: SiNodedotjs, color: '#339933' },
    { name: 'Express.js', icon: SiExpress, color: '#000000' },
    { name: 'Python', icon: SiPython, color: '#3776AB' },
    { name: 'Kotlin', icon: SiKotlin, color: '#7F52FF' }
  ];

  const databaseTools = [
    { name: 'Oracle', icon: GrOracle, color: '#F80000' },
    { name: 'SQLite', icon: SiSqlite, color: '#003B57' },
    { name: 'MySQL', icon: GrMysql, color: '#4479A1' },
    { name: 'MongoDB', icon: SiMongodb, color: '#47A248' },
    { name: 'Git', icon: SiGit, color: '#F05032' }
  ];

  const renderIcon = (icon, color) => {
    try {
      if (typeof icon === 'string') {
        // For emoji icons
        return <span style={{ fontSize: '24px' }}>{icon}</span>;
      } else if (icon) {
        // For React Icons
        const IconComponent = icon;
        return <IconComponent size={24} color={color} />;
      }
      // Fallback
      return <div style={{ width: 24, height: 24, backgroundColor: color, borderRadius: '4px' }} />;
    } catch (error) {
      console.error('Error rendering icon:', error);
      return <div style={{ width: 24, height: 24, backgroundColor: color, borderRadius: '4px' }} />;
    }
  };

  return (
    <section id="skills" className="py-5">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">
            <span>Technical</span> <span>Skills</span>
          </h2>
        </div>

        {/* Frontend Skills */}
        <div className="skills-category">
          <h3 className="skills-category-title">
            <span>Frontend</span> <span className="highlight">Development</span>
          </h3>
          <div className="skills-container">
            {frontendSkills.map((skill, index) => (
              <div key={index} className="skill-item" role="button" tabIndex={0}>
                {renderIcon(skill.icon, skill.color)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Backend Skills */}
        <div className="skills-category">
          <h3 className="skills-category-title">
            <span>Backend</span> <span className="highlight">Development</span>
          </h3>
          <div className="skills-container">
            {backendSkills.map((skill, index) => (
              <div key={index} className="skill-item" role="button" tabIndex={0}>
                {renderIcon(skill.icon, skill.color)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Database & Tools */}
        <div className="skills-category">
          <h3 className="skills-category-title">
            <span>Database</span> <span className="highlight">& Tools</span>
          </h3>
          <div className="skills-container">
            {databaseTools.map((skill, index) => (
              <div key={index} className="skill-item" role="button" tabIndex={0}>
                {renderIcon(skill.icon, skill.color)}
                <span className="skill-name">{skill.name}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
