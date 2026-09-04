import React from 'react';
import './About.css';

const techStack = [
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',        name: 'Java' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',    name: 'Spring Boot' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',      name: 'React.js' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', name: 'JavaScript' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',      name: 'MySQL' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', name: 'PostgreSQL' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',          name: 'Git & GitHub' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', name: 'Tailwind CSS' },
];

const infoCards = [
  { icon: '💼', label: 'Experience', value: 'RED NEURON LAB', sub: 'Web Developer Intern' },
  { icon: '🎓', label: 'Degree', value: 'MCA Student', sub: 'Pune University' },
  { icon: '📍', label: 'Location', value: 'Pune, India', sub: 'Maharashtra' },
  { icon: '⚡', label: 'Specialization', value: 'Java Full Stack', sub: 'Spring Boot & React' },
];

const About = () => (
  <section id="about" className="about-section">
    <div className="section-inner about-centered">
      
      {/* Centered Title */}
      <h2 className="about-main-title">
        About <span className="about-accent">Me</span>
      </h2>

      {/* Centered Bio Description Paragraph */}
      <p className="about-main-description">
        I'm a passionate Full Stack Developer based in Pune, India. With a strong foundation in software development, I specialize in building scalable web applications using Java, Spring Boot, React.js, MySQL, and modern development practices. I love turning ideas into clean, efficient solutions that solve real-world problems.
      </p>

      {/* Info Cards Row */}
      <div className="about-info-row">
        {infoCards.map((c, i) => (
          <div key={i} className="about-info-card card-shine">
            <div className="about-info-icon-badge">
              <span className="about-info-icon-symbol">{c.icon}</span>
            </div>
            <p className="about-info-label">{c.label}</p>
            <p className="about-info-value">{c.value}</p>
            <p className="about-info-sub">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Tech Stack */}
      <div className="about-tech-wrapper">
        <p className="about-tech-label">Technologies I work with</p>
        <div className="about-tech-grid">
          {techStack.map((t, i) => (
            <div key={i} className="about-tech-chip">
              <img src={t.icon} alt={t.name} className="about-tech-icon" />
              <span>{t.name}</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  </section>
);

export default About;
