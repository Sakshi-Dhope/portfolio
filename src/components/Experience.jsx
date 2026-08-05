import React from 'react';
import './Experience.css';

const Experience = () => {
  return (
    <section id="experience" className="experience-section">
      <div className="section-inner experience-centered">
        <h2 className="section-title">
          Professional <span>Experience</span>
        </h2>
        <p className="section-sub">
          Real-world industry experience building production web software and APIs.
        </p>

        <div className="experience-card card-shine">
          <div className="experience-top-row">
            <div className="experience-title-wrap">
              <div className="experience-icon-badge">
                <span>💼</span>
              </div>
              <div className="experience-role-group">
                <h3 className="experience-role">Software Development Intern</h3>
                <a href="https://settribe.com/" target="_blank" rel="noreferrer" className="experience-company">
                  @ SETTribe LLP ↗
                </a>
              </div>
            </div>

            <div className="experience-meta-wrap">
              <span className="tag-pill">Jan 2026 – Present</span>
              <span className="experience-location">📍 On-site · Pune</span>
            </div>
          </div>

          <div className="experience-divider" />

          <ul className="experience-points">
            {[
              'Developing and maintaining frontend and backend features using Java Full Stack technologies.',
              'Currently working on live projects including TMS (Pandharkawda Tappal Management System), Meeting & Task Planner, and College Management System.',
              'Integrating REST APIs, managing MySQL databases, and performing Unit testing and bug fixing.',
              'Led a development sub-team to ensure timely delivery of sprint milestones.',
            ].map((point, i) => (
              <li key={i} className="experience-point">
                <span className="experience-bullet">▹</span>
                <span>{point}</span>
              </li>
            ))}
          </ul>

          <div className="experience-tech">
            {[
              { name: 'React.js',    logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
              { name: 'Java',        logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg' },
              { name: 'Spring Boot', logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
              { name: 'MySQL',       logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
              { name: 'Git',         logo: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
            ].map(tech => (
              <span key={tech.name} className="tag-pill">
                <img src={tech.logo} alt={tech.name} style={{ width: '14px', height: '14px', objectFit: 'contain', flexShrink: 0 }} />
                {tech.name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
