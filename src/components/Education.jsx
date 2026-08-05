import React from 'react';
import './Education.css';

const education = [
  {
    degree: 'Master of Computer Application (MCA)',
    institution: 'Pune University',
    period: 'Aug 2024 – Jul 2026',
    score: 'CGPA: 7.61 / 10',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    institution: 'Pune University',
    period: 'Jul 2021 – Apr 2024',
    score: 'CGPA: 8.54 / 10',
  },
  {
    degree: 'HSC (12th Grade)',
    institution: 'Maharashtra State Board',
    period: 'Jun 2020 – Apr 2021',
    score: '85.17%',
  },
  {
    degree: 'SSC (10th Grade)',
    institution: 'Maharashtra State Board',
    period: 'Jun 2018 – Apr 2019',
    score: '71.60%',
  },
];

const Education = () => {
  return (
    <section id="education" className="education-section">
      <div className="section-inner education-centered">
        <h2 className="section-title">
          Educational <span>Background</span>
        </h2>
        <p className="section-sub">
          My academic qualifications and foundational computer science learning.
        </p>

        <div className="education-grid">
          {education.map((item, i) => (
            <div key={i} className="education-card card-shine">
              <div className="education-icon-badge">
                <span>🎓</span>
              </div>
              <h4 className="education-degree">{item.degree}</h4>
              <p className="education-institution">{item.institution}</p>
              <div className="education-meta">
                <span className="education-period">{item.period}</span>
                {item.score && (
                  <span className="tag-pill">{item.score}</span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Education;
