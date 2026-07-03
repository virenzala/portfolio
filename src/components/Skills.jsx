import React from 'react';
import './Skills.css';

const Skills = () => {
  const skillCategories = [
    {
      title: "Languages",
      skills: ["TypeScript", "JavaScript", "Python", "C", "PHP"]
    },
    {
      title: "Frontend",
      skills: ["Next.js", "React.js", "Angular", "RxJS", "HTML5", "CSS3", "MUI", "Tailwind CSS"]
    },
    {
      title: "3D & Graphics",
      skills: ["Three.js", "React Three Fiber"]
    },
    {
      title: "Backend & DB",
      skills: ["Node.js", "Express.js", "MongoDB"]
    },
    {
      title: "Tools",
      skills: ["GitHub", "Postman", "Figma", "Angular CLI", "Zustand", "Capacitor"]
    },
    {
      title: "Interests & Focus",
      skills: ["AI Systems", "3D Web", "Full-Stack Dev", "UI/UX Design"]
    },
    {
      title: "Languages Spoken",
      skills: ["English", "Hindi", "Gujarati"]
    }
  ];

  return (
    <section className="skills-section" id="skills">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="serif-title">Technical</span> Expertise
        </h2>
        
        <div className="skills-grid reveal">
          {skillCategories.map((category, index) => (
            <div className="skill-card card" key={index}>
              <h3 className="skill-title">{category.title}</h3>
              <div className="skill-tags">
                {category.skills.map((skill, idx) => (
                  <span className="skill-tag" key={idx}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
