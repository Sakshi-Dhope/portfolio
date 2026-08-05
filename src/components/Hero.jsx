import React, { useState, useEffect } from 'react';
import './Hero.css';

const Hero = () => {
  const [text, setText] = useState('');
  const titles = ['Full Stack Developer', 'Java Developer', 'React Developer', 'Software Developer','Web Developer','MCA Student'];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    let current = titles[titleIndex];
    setText('');
    const type = setInterval(() => {
      if (i <= current.length) { setText(current.slice(0, i)); i++; }
      else { clearInterval(type); setTimeout(() => setTitleIndex(p => (p + 1) % titles.length), 2200); }
    }, 72);
    return () => clearInterval(type);
  }, [titleIndex]);

  const stats = [
    { num: '6+', label: 'Months Exp.' },
    { num: '3+', label: 'Live Projects' },
    { num: '8+', label: 'Technologies' },
  ];

  return (
    <section id="hero" className="hero-section">
      <div className="hero-blob hero-blob-1" />
      <div className="hero-blob hero-blob-2" />
      <div className="hero-blob hero-blob-3" />
      <div className="hero-blob hero-blob-4" />

      <div className="hero-container">
        <div className="hero-content">
          {/* ── Text ── */}
          <div>
            <p className="hero-eyebrow"> Hi there, I'm</p>

            <h1 className="hero-name">
              <span className="grad">Sakshi Dhope</span>
            </h1>

            <div className="hero-typing-wrap">
              <span className="hero-typing-prefix">I'm a</span>
              <span className="typing-cursor">{text}</span>
            </div>

            <p className="hero-desc">
              Aspiring Software Developer &amp; MCA student building full-stack web applications with Java, Spring Boot, React.js, and MySQL. Passionate about clean code and user-centric design.
            </p>

            {/* Stats */}
            <div className="hero-stats">
              {stats.map((s, i) => (
                <div key={i} className="hero-stat-item">
                  <span className="hero-stat-num">{s.num}</span>
                  <span className="hero-stat-label">{s.label}</span>
                </div>
              ))}
            </div>

            <div className="hero-buttons">
              <a href="#projects" className="hero-btn-primary">
                View Projects
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14"/><path d="m12 5 7 7-7 7"/></svg>
              </a>
              <a href="#contact" className="hero-btn-secondary">
                Get in Touch 
              </a>
            </div>
          </div>

          {/* ── Photo ── */}
          <div className="hero-photo-area">
            <div className="hero-photo-wrap">
              <div className="hero-photo-border" />
              <div className="hero-photo-box">
                <img
                  src="/profile.jpg.jpeg"
                  alt="Sakshi Dhope"
                  className="hero-photo"
                  onError={e => { e.target.src = 'https://placehold.co/400x480/1a0d3b/a78bfa?text=Sakshi+Dhope'; }}
                />
                <div className="hero-photo-overlay" />
              </div>
            </div>
            <div className="hero-badge">
              <span className="hero-badge-dot" />
              Available for new opportunities
            </div>
          </div>
        </div>

        {/* Scroll cue centered at bottom of hero section */}
        <div className="hero-scroll">
          <span>scroll</span>
          <div className="hero-scroll-line" />
        </div>
      </div>
    </section>
  );
};

export default Hero;
