import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
      setCurrentIndex((prev) => (prev + 1) % totalPages);
    }, 4000);

    return () => clearInterval(timer);
  }, [isHovered, totalPages]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % totalPages);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + totalPages) % totalPages);
  };

  const visibleProjects = projects.slice(
    currentIndex * itemsPerPage,
    currentIndex * itemsPerPage + itemsPerPage
  );

  return (
    <section id="projects" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0a0a0f]">
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="flex justify-between items-center mb-8">
            <div className="section-divider mb-0">
              <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
                Projects
              </h2>
            </div>

            {/* Slider Navigation Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Projects"
                className="w-10 h-10 rounded-full border border-[#1e1b2e] bg-[#12121d] hover:bg-[#7c6af7]/20 hover:border-[#7c6af7]/50 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Projects"
                className="w-10 h-10 rounded-full border border-[#1e1b2e] bg-[#12121d] hover:bg-[#7c6af7]/20 hover:border-[#7c6af7]/50 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6"/></svg>
              </button>
            </div>
          </div>

          {/* Carousel container */}
          <div
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
            className="relative overflow-hidden"
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4, ease: 'easeInOut' }}
                className="grid sm:grid-cols-2 lg:grid-cols-2 gap-6"
              >
                {visibleProjects.map((project, index) => (
                  <article
                    key={index}
                    className="card-shine group flex flex-col bg-[#12121d] border border-[#1e1b2e] rounded-2xl p-6 hover:border-[#7c6af7]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7c6af7]/10 transition-all duration-300 min-h-[290px]"
                  >
                    {/* Header */}
                    <div className="flex justify-between items-start mb-6">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-[#7c6af7]/10 flex items-center justify-center text-[#7c6af7] group-hover:bg-[#7c6af7]/20 transition-colors">
                          <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"/></svg>
                        </div>
                        {project.status && (
                          <span className="px-2.5 py-1 text-[10px] font-bold tracking-wider text-[#10b981] bg-[#10b981]/10 border border-[#10b981]/30 rounded-full flex items-center gap-1.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#10b981] animate-pulse"></span>
                            {project.status}
                          </span>
                        )}
                      </div>
                      <div className="flex gap-3 text-[#475569]">
                        <a href={project.github} className="hover:text-white transition-colors" aria-label="GitHub">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
                        </a>
                        <a href={project.live} className="hover:text-white transition-colors" aria-label="Live demo">
                          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>
                        </a>
                      </div>
                    </div>

                    {/* Content */}
                    <h3 className="text-lg font-bold text-white mb-1 group-hover:text-[#a998ff] transition-colors" style={{ fontFamily: 'Outfit, sans-serif' }}>
                      {project.title}
                    </h3>
                    <p className="text-xs text-[#475569] font-mono mb-4">{project.subtitle}</p>
                    <p className="text-[#64748b] text-sm leading-relaxed flex-grow mb-6">{project.description}</p>

                    {/* Tech Tags */}
                    <div className="flex flex-wrap gap-2 mt-auto">
                      {project.techStack.map(tech => (
                        <span key={tech} className="tag-pill">{tech}</span>
                      ))}
                    </div>
                  </article>
                ))}
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center items-center gap-2 mt-8">
            {Array.from({ length: totalPages }).map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === i ? 'w-8 bg-[#7c6af7]' : 'w-2 bg-[#1e1b2e] hover:bg-[#7c6af7]/50'
                }`}
                aria-label={`Go to slide ${i + 1}`}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Projects;
