import React from 'react';
import './Skills.css';

const di = 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons';

const skillCategories = [
  {
    title: 'Frontend',
    color: 'var(--accent-2)',
    icon: `${di}/html5/html5-original.svg`,
    skills: [
      { name: 'HTML5',       logo: `${di}/html5/html5-original.svg` },
      { name: 'CSS3',        logo: `${di}/css3/css3-original.svg` },
      { name: 'React.js',    logo: `${di}/react/react-original.svg` },
      { name: 'JavaScript',  logo: `${di}/javascript/javascript-original.svg` },
      { name: 'Tailwind CSS',logo: `${di}/tailwindcss/tailwindcss-original.svg` },
    ],
  },
  {
    title: 'Backend',
    color: 'var(--accent)',
    icon: `${di}/java/java-original.svg`,
    skills: [
      { name: 'Java',        logo: `${di}/java/java-original.svg` },
      { name: 'Spring Boot', logo: `${di}/spring/spring-original.svg` },
    ],
  },
  {
    title: 'Tools & DevOps',
    color: 'var(--teal)',
    icon: `${di}/git/git-original.svg`,
    skills: [
      { name: 'Git',         logo: `${di}/git/git-original.svg` },
      { name: 'GitHub',      logo: `${di}/github/github-original.svg` },
      { name: 'VS Code',     logo: `${di}/vscode/vscode-original.svg` },
      { name: 'DBeaver',     logo: `${di}/dbeaver/dbeaver-original.svg` },
      { name: 'Render',      logo: null },
      { name: 'STS',         logo: `${di}/spring/spring-original.svg` },
    ],
  },
  {
    title: 'Soft Skills',
    color: 'var(--green)',
    icon: null,
    skills: [
      { name: 'Team Lead',          logo: null },
      { name: 'Project Management', logo: null },
      { name: 'Time Management',    logo: null },
      { name: 'Problem Solving',    logo: null },
    ],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="skills-section">
      <div className="section-inner">
        <div className="skills-content fade-in-up">
          <h2 className="section-title">Technical <span>Skills</span></h2>
          <p className="section-sub">Languages, frameworks, databases, and developer tools I use daily.</p>

          <div className="skills-grid">
            {skillCategories.map((cat, ci) => (
              <div
                key={ci}
                className="skill-category-card card-shine fade-in-up"
                style={{ animationDelay: `${ci * 0.1}s` }}
              >
                {/* Category Header */}
                <div className="skill-category-header">
                  <div className="skill-icon-box">
                    {cat.icon
                      ? <img src={cat.icon} alt={cat.title} className="skill-icon-img" />
                      : <span className="skill-icon">🤝</span>
                    }
                  </div>
                  <h3 className="skill-category-title" style={{ color: cat.color }}>
                    {cat.title}
                  </h3>
                </div>

                {/* Skills Badges */}
                <div className="skills-list">
                  {cat.skills.map((skill, si) => (
                    <span
                      key={si}
                      className="skill-badge fade-in-scale"
                      style={{ animationDelay: `${ci * 0.1 + si * 0.05}s` }}
                    >
                      {skill.logo && (
                        <img src={skill.logo} alt={skill.name} className="skill-badge-icon" />
                      )}
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
