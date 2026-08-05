import React, { useState, useEffect } from 'react';
import './Certificates.css';

const certificates = [
  {
    id: 1,
    name: 'Azure AI Fundamentals',
    issuer: 'Microsoft Certified',
    year: 'Feb 2025',
    color: '#0078d4',
    image: '/certificates/azure-ai.jpg.jpeg',
    score: null,
    badge: 'Microsoft Certified',
  },
  {
    id: 2,
    name: 'Cloud Computing',
    issuer: 'NPTEL · IIT Kharagpur',
    year: 'Jan–Apr 2026',
    color: '#f4a01c',
    image: '/certificates/nptel-cloud.jpg.jpeg',
    score: '60%',
    badge: 'Elite',
  },
  {
    id: 3,
    name: 'Data Analytics with Python',
    issuer: 'NPTEL · IIT Roorkee',
    year: 'Jan–Apr 2026',
    color: '#34a853',
    image: '/certificates/nptel-python.jpg.jpeg',
    score: '57%',
    badge: null,
  },
  {
    id: 4,
    name: 'Cybersecurity Essentials',
    issuer: 'Cisco Networking Academy · NASSCOM',
    year: 'Mar 2025',
    color: '#1ba0d7',
    image: '/certificates/cisco-cyber.jpg.jpeg',
    score: null,
    badge: 'Completion',
  },
  {
    id: 5,
    name: 'National IP Awareness Mission',
    issuer: 'Govt. of India · NIPAM',
    year: 'Feb 2025',
    color: '#ff6b00',
    image: '/certificates/nipam.jpg.jpeg',
    score: null,
    badge: 'Participation',
  },
  {
    id: 6,
    name: 'IKS-TKDL Traditional Knowledge',
    issuer: 'Ministry of Education · CSIR',
    year: 'Apr 2025',
    color: '#e07b39',
    image: '/certificates/iks-tkdl.jpg.jpeg',
    score: '75%+',
    badge: 'Merit',
  },
  {
    id: 7,
    name: 'Google Cloud Workshop',
    issuer: 'Indian OpenSource Community',
    year: 'Nov 2025',
    color: '#4285f4',
    image: '/certificates/google-cloud.jpg.jpeg',
    score: null,
    badge: 'Participation',
  },
  {
    id: 8,
    name: 'C & Cpp Training',
    issuer: 'IIT Bombay · Spoken Tutorial',
    year: 'Mar 2022',
    color: '#7c6af7',
    image: '/certificates/iit-cpp.jpg.jpeg',
    score: null,
    badge: 'Participation',
  },
  {
    id: 9,
    name: 'Corporate Mentorship Program',
    issuer: 'VIOSA · VPASCC',
    year: 'Aug 2023',
    color: '#a998ff',
    image: '/certificates/viosa.jpg.jpeg',
    score: null,
    badge: 'Completion',
  },
];

const Certificates = () => {
  const [selected, setSelected] = useState(null);
  const [imgError, setImgError] = useState({});
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(
    typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 2
  );

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 640 ? 1 : 2);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(certificates.length / itemsPerPage);

  useEffect(() => {
    if (isHovered || selected) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, selected, totalPages]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const handleImgError = (id) => {
    setImgError(prev => ({ ...prev, [id]: true }));
  };

  const visibleCertificates = certificates.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="certificates" className="cert-section">
      <div className="cert-container">
        <div className="cert-header-wrap">
          <div>
            <h2 className="section-title">
               <span>Certifications</span>
            </h2>
            <p className="section-sub" style={{ marginBottom: '1.5rem' }}>
              Professional certifications, national level accreditations, and course completions.
            </p>
          </div>

          {/* Slider Controls */}
          <div className="cert-controls">
            <button
              onClick={handlePrev}
              aria-label="Previous Certificates"
              className="cert-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Certificates"
              className="cert-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Carousel container */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="cert-slider-wrapper"
        >
          <div className="cert-grid">
            {visibleCertificates.map((cert) => (
              <div
                key={cert.id}
                onClick={() => setSelected(cert)}
                className="cert-card card-shine"
              >
                {/* Certificate Image */}
                <div className="cert-image-wrap">
                  {!imgError[cert.id] ? (
                    <img
                      src={cert.image}
                      alt={cert.name}
                      className="cert-image"
                      onError={() => handleImgError(cert.id)}
                    />
                  ) : (
                    <div
                      className="cert-image-fallback"
                      style={{ background: `linear-gradient(135deg, ${cert.color}18 0%, #0a0a0f 100%)` }}
                    >
                      <div
                        className="cert-image-icon"
                        style={{ background: `${cert.color}22`, border: `2px solid ${cert.color}44` }}
                      >
                        <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={cert.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                          <circle cx="12" cy="8" r="7"/>
                          <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                        </svg>
                      </div>
                      <p className="cert-fallback-text">Add image to<br /><span className="cert-fallback-mono">{cert.image}</span></p>
                    </div>
                  )}
                  <div className="cert-overlay">
                    <div className="cert-overlay-btn">
                      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                      View Certificate
                    </div>
                  </div>
                </div>

                {/* Card Info */}
                <div className="cert-info">
                  <div className="cert-info-header">
                    <div
                      className="cert-dot"
                      style={{ background: cert.color }}
                    />
                    <div style={{minWidth: 0}}>
                      <h3 className="cert-name">{cert.name}</h3>
                      <p className="cert-issuer">{cert.issuer}</p>
                    </div>
                  </div>
                  <div className="cert-tags">
                    <span
                      className="cert-tag-year"
                      style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}30` }}
                    >
                      {cert.year}
                    </span>
                    {cert.badge && (
                      <span
                        className="cert-tag-badge"
                        style={{ background: `${cert.color}25`, color: cert.color, border: `1px solid ${cert.color}40` }}
                      >
                        ★ {cert.badge}
                      </span>
                    )}
                    {cert.score && (
                      <span className="cert-tag-score">
                        {cert.score}
                      </span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="cert-indicators">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrentIndex(i)}
              className={`cert-indicator ${currentIndex === i ? 'active' : 'inactive'}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      {selected && (
        <div
          className="cert-modal-overlay"
          onClick={() => setSelected(null)}
        >
          <div
            className="cert-modal"
            onClick={e => e.stopPropagation()}
          >
            <button
              onClick={() => setSelected(null)}
              className="cert-modal-close"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
            </button>

            <div className="cert-modal-image-wrap">
              {!imgError[selected.id] ? (
                <img
                  src={selected.image}
                  alt={selected.name}
                  className="cert-modal-image"
                  onError={() => handleImgError(selected.id)}
                />
              ) : (
                <div
                  className="cert-modal-fallback"
                  style={{ background: `linear-gradient(135deg, ${selected.color}18 0%, #0a0a0f 100%)` }}
                >
                  <div className="cert-modal-icon" style={{ background: `${selected.color}22`, border: `2px solid ${selected.color}44` }}>
                    <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={selected.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                  </div>
                  <p className="cert-modal-fallback-text">
                    Save your certificate image as<br />
                    <span className="cert-modal-fallback-mono">{selected.image}</span>
                  </p>
                </div>
              )}
            </div>

            <div className="cert-modal-info">
              <div>
                <h3 className="cert-modal-name">{selected.name}</h3>
                <p className="cert-modal-issuer">{selected.issuer}</p>
              </div>
              <span
                className="cert-modal-year"
                style={{ background: `${selected.color}15`, color: selected.color, border: `1px solid ${selected.color}30` }}
              >
                {selected.year}
              </span>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Certificates;
