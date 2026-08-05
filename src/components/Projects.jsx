import React, { useState, useEffect } from 'react';
import './Projects.css';

const projects = [
  {
    title: 'PlantKart',
    subtitle: 'Online Plant Shopping System',
    description:
      'A responsive e-commerce web app for browsing and purchasing plants online. Features include user authentication, a product catalog, and a smooth shopping cart experience.',
    techStack: ['HTML', 'CSS', 'JavaScript'],
    github: '#',
    live: '#',
  },
  {
    title: 'TaskPlanner',
    subtitle: 'Meeting and Task Planner System',
    description:
      'A full-stack productivity suite enabling teams to schedule meetings, assign tasks, and track progress in real-time — boosting team efficiency significantly.',
    techStack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    github: '#',
    live: '#',
  },
  {
    title: 'CollegeCMS',
    subtitle: 'College Management System',
    description:
      'A comprehensive admin platform featuring modules for admissions, fee management, user roles, dynamic reporting, and more for educational institutions.',
    techStack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    github: '#',
    live: '#',
  },
  {
    title: 'TMS Pandharkawda',
    subtitle: 'Tappal Management System',
    description:
      'A digital document management system designed to streamline inward and outward official correspondence tracking, file status monitoring, and record keeping.',
    techStack: ['Java', 'Spring Boot', 'React.js', 'MySQL'],
    status: 'Currently Working On',
    github: '#',
    live: '#',
  },
];

const Projects = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);
  const [itemsPerPage, setItemsPerPage] = useState(
    typeof window !== 'undefined' && window.innerWidth < 640 ? 1 : 2
  );
  const [isAnimating, setIsAnimating] = useState(false);

  useEffect(() => {
    const handleResize = () => {
      setItemsPerPage(window.innerWidth < 640 ? 1 : 2);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const totalPages = Math.ceil(projects.length / itemsPerPage);

  useEffect(() => {
    if (isHovered) return;

    const timer = setInterval(() => {
      handleNext();
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, totalPages, currentIndex]);

  const handleNext = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev + 1) % totalPages);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handlePrev = () => {
    if (isAnimating) return;
    setIsAnimating(true);
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const handleDotClick = (i) => {
    if (isAnimating || i === currentIndex) return;
    setIsAnimating(true);
    setCurrentIndex(i);
    setTimeout(() => setIsAnimating(false), 400);
  };

  const visibleProjects = projects.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="projects" className="projects-section">
      <div className="projects-container">
        
        <div className="projects-header">
          <div>
            <h2 className="section-title">
              Featured <span>Projects</span>
            </h2>
            <p className="section-sub" style={{ marginBottom: '1.5rem' }}>
              Showcasing web applications, management systems, and e-commerce solutions I've engineered.
            </p>
          </div>

          {/* Slider Navigation Buttons */}
          <div className="projects-nav">
            <button
              onClick={handlePrev}
              aria-label="Previous Projects"
              className="projects-nav-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
            </button>
            <button
              onClick={handleNext}
              aria-label="Next Projects"
              className="projects-nav-btn"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
            </button>
          </div>
        </div>

        {/* Carousel container */}
        <div
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="carousel-container"
        >
          <div
            key={currentIndex}
            className={`projects-grid ${isAnimating ? 'slide-animate' : ''}`}
          >
            {visibleProjects.map((project, index) => (
              <article
                key={index}
                className="project-card card-shine"
              >
                {/* Header */}
                <div className="project-card-header">
                  <div className="project-icon-group">
                    <div className="project-icon">
                      <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                    </div>
                    {project.status && (
                      <span className="project-status">
                        <span className="status-dot animate-pulse"></span>
                        {project.status}
                      </span>
                    )}
                  </div>
                  <div className="project-links">
                    <a href={project.github} className="project-link" aria-label="GitHub">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                    </a>
                    <a href={project.live} className="project-link" aria-label="Live demo">
                      <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                    </a>
                  </div>
                </div>

                {/* Content */}
                <h3 className="project-card-title">
                  {project.title}
                </h3>
                <p className="project-card-subtitle">{project.subtitle}</p>
                <p className="project-card-desc">{project.description}</p>

                {/* Tech Tags */}
                <div className="project-tags">
                  {project.techStack.map(tech => (
                    <span key={tech} className="tag-pill">{tech}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Dots Indicator */}
        <div className="carousel-dots">
          {Array.from({ length: totalPages }).map((_, i) => (
            <button
              key={i}
              onClick={() => handleDotClick(i)}
              className={`carousel-dot ${currentIndex === i ? 'active' : ''}`}
              aria-label={`Go to slide ${i + 1}`}
            />
          ))}
        </div>
        
      </div>
    </section>
  );
};

export default Projects;
