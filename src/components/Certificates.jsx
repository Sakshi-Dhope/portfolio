import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
    <section id="certificates" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0d0d16]">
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
                Certifications
              </h2>
            </div>

            {/* Slider Controls */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                aria-label="Previous Certificates"
                className="w-10 h-10 rounded-full border border-[#1e1b2e] bg-[#12121d] hover:bg-[#7c6af7]/20 hover:border-[#7c6af7]/50 text-white flex items-center justify-center transition-all cursor-pointer"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m15 18-6-6 6-6"/></svg>
              </button>
              <button
                onClick={handleNext}
                aria-label="Next Certificates"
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
                className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-6"
              >
                {visibleCertificates.map((cert) => (
                  <div
                    key={cert.id}
                    onClick={() => setSelected(cert)}
                    className="group cursor-pointer bg-[#12121d] border border-[#1e1b2e] rounded-2xl overflow-hidden hover:border-[#7c6af7]/50 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#7c6af7]/10 transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Certificate Image */}
                    <div className="relative h-48 overflow-hidden bg-[#0a0a0f]">
                      {!imgError[cert.id] ? (
                        <img
                          src={cert.image}
                          alt={cert.name}
                          className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                          onError={() => handleImgError(cert.id)}
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col items-center justify-center gap-3"
                          style={{ background: `linear-gradient(135deg, ${cert.color}18 0%, #0a0a0f 100%)` }}
                        >
                          <div
                            className="w-14 h-14 rounded-full flex items-center justify-center"
                            style={{ background: `${cert.color}22`, border: `2px solid ${cert.color}44` }}
                          >
                            <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke={cert.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                              <circle cx="12" cy="8" r="7"/>
                              <polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/>
                            </svg>
                          </div>
                          <p className="text-xs text-[#475569] text-center px-4">Add image to<br /><span className="font-mono text-[#64748b]">{cert.image}</span></p>
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/0 group-hover:bg-black/30 transition-colors flex items-center justify-center">
                        <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 text-white text-xs font-semibold flex items-center gap-2">
                          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/></svg>
                          View Certificate
                        </div>
                      </div>
                    </div>

                    {/* Card Info */}
                    <div className="p-5 flex flex-col justify-between flex-grow">
                      <div className="flex items-start gap-3">
                        <div
                          className="w-2.5 h-2.5 rounded-full mt-1.5 flex-shrink-0"
                          style={{ background: cert.color }}
                        />
                        <div className="min-w-0">
                          <h3 className="text-base font-bold text-white leading-snug truncate">{cert.name}</h3>
                          <p className="text-xs text-[#64748b] mt-0.5 truncate">{cert.issuer}</p>
                        </div>
                      </div>
                      <div className="mt-4 flex items-center gap-2 flex-wrap">
                        <span
                          className="text-[10px] font-mono px-2.5 py-1 rounded-full"
                          style={{ background: `${cert.color}15`, color: cert.color, border: `1px solid ${cert.color}30` }}
                        >
                          {cert.year}
                        </span>
                        {cert.badge && (
                          <span
                            className="text-[10px] font-semibold px-2.5 py-1 rounded-full"
                            style={{ background: `${cert.color}25`, color: cert.color, border: `1px solid ${cert.color}40` }}
                          >
                            ★ {cert.badge}
                          </span>
                        )}
                        {cert.score && (
                          <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-white/5 text-[#94a3b8] border border-white/10">
                            {cert.score}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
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

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.85, opacity: 0 }}
              transition={{ type: 'spring', damping: 20, stiffness: 200 }}
              className="relative max-w-3xl w-full bg-[#12121d] rounded-2xl overflow-hidden shadow-2xl border border-[#27272a]"
              onClick={e => e.stopPropagation()}
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/50 backdrop-blur-sm text-white flex items-center justify-center hover:bg-black/70 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
              </button>

              <div className="bg-[#0a0a0f]">
                {!imgError[selected.id] ? (
                  <img
                    src={selected.image}
                    alt={selected.name}
                    className="w-full max-h-[65vh] object-contain"
                    onError={() => handleImgError(selected.id)}
                  />
                ) : (
                  <div
                    className="h-64 flex flex-col items-center justify-center gap-4"
                    style={{ background: `linear-gradient(135deg, ${selected.color}18 0%, #0a0a0f 100%)` }}
                  >
                    <div className="w-20 h-20 rounded-full flex items-center justify-center" style={{ background: `${selected.color}22`, border: `2px solid ${selected.color}44` }}>
                      <svg xmlns="http://www.w3.org/2000/svg" width="36" height="36" viewBox="0 0 24 24" fill="none" stroke={selected.color} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="7"/><polyline points="8.21 13.89 7 23 12 20 17 23 15.79 13.88"/></svg>
                    </div>
                    <p className="text-[#64748b] text-sm text-center px-6">
                      Save your certificate image as<br />
                      <span className="font-mono text-[#94a3b8] text-xs">{selected.image}</span>
                    </p>
                  </div>
                )}
              </div>

              <div className="p-5 flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-bold text-white">{selected.name}</h3>
                  <p className="text-sm text-[#64748b]">{selected.issuer}</p>
                </div>
                <span
                  className="text-xs font-mono px-3 py-1.5 rounded-full flex-shrink-0"
                  style={{ background: `${selected.color}15`, color: selected.color, border: `1px solid ${selected.color}30` }}
                >
                  {selected.year}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Certificates;
