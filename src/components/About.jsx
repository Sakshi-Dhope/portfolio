import React from 'react';
import './About.css';

const techStack = [
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',      name: 'React.js' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg',        name: 'Java' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg',    name: 'Spring Boot' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg', name: 'JavaScript' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg',      name: 'MySQL' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg', name: 'PostgreSQL' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',          name: 'Git & GitHub' },
  { icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg', name: 'Tailwind CSS' },
];

const infoCards = [
  { icon: '💼', label: 'Experience', value: 'SETTribe LLP', sub: 'Software Dev Intern' },
  { icon: '🎓', label: 'Degree', value: 'MCA', sub: 'Pune University' },
  { icon: '📍', label: 'Location', value: 'Pune, India', sub: 'Maharashtra' },
  { icon: '🌐', label: 'Available', value: 'Open to Work', sub: 'Full-time / Internship' },
];

const About = () => (
  <section id="about" className="about-section">
    <div className="section-inner">
      
      <h2 className="section-title">About <span>Me</span></h2>
      <p className="section-sub">A passionate developer who loves turning ideas into elegant solutions.</p>

      {/* Info Cards */}
      <div className="about-info-row">
        {infoCards.map((c, i) => (
          <div key={i} className="about-info-card card-shine">
            <div className="about-info-icon">{c.icon}</div>
            <p className="about-info-label">{c.label}</p>
            <p className="about-info-value">{c.value}</p>
            <p className="about-info-sub">{c.sub}</p>
          </div>
        ))}
      </div>

      {/* Bio */}
      <div className="about-bio card-shine">
        <p>
          I'm <b>Sakshi Dhope</b>, an aspiring software developer and{' '}
          <span className="acc">MCA student</span> at Pune University, passionate about building
          scalable, user-friendly web applications that solve real-world problems.
        </p>
        <p>
          Currently gaining hands-on experience as a{' '}
          <span className="acc">Software Development Intern at SETTribe LLP</span>, where I contribute
          to production-ready applications using the <b>Java Full Stack</b> — from building REST APIs
          to designing responsive frontends with React.js.
        </p>
      </div>

      {/* Tech */}
      <p className="about-tech-label">Technologies I work with</p>
      <div className="about-tech-grid">
        {techStack.map((t, i) => (
          <div key={i} className="about-tech-chip">
            <img src={t.icon} alt={t.name} className="about-tech-icon" />
            {t.name}
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default About;
