import React from 'react';
import './Education.css';

const Education = () => {
  const education = [
    {
      degree: 'Master of Computer Application',
      institution: 'Pune University',
      period: 'Aug 2024 – Jul 2026',
    },
    {
      degree: 'Bachelor of Computer Application',
      institution: 'Pune University',
      period: 'Jul 2021 – Apr 2024',
      score: 'GPA: 8.54 / 10',
    },
    {
      degree: 'HSC (12th Grade)',
      institution: 'Maharashtra Board',
      period: 'Jun 2020 – Apr 2021',
      score: '85.17%',
    },
    {
      degree: 'SSC (10th Grade)',
      institution: 'Maharashtra Board',
      period: 'Jun 2018 – Apr 2019',
      score: '71.60%',
    },
  ];

  return (
    <section id="education" className="education-section">
      <div className="education-container">
        <div className="section-divider">
          <h2 className="education-title">Education</h2>
        </div>

        <div className="timeline-wrapper">
          <div className="timeline-line" />
          <div className="timeline-items">
            {education.map((item, i) => (
              <div key={i} className="timeline-item card-shine">
                <div className="timeline-dot" />
                <h4 className="timeline-degree">{item.degree}</h4>
                <p className="timeline-institution">{item.institution}</p>
                <div className="timeline-meta">
                  <span className="timeline-period">{item.period}</span>
                  {item.score && (
                    <span className="tag-pill">{item.score}</span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Education;
