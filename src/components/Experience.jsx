import React from 'react';
import { motion } from 'framer-motion';

const Experience = () => {
  return (
    <section id="experience" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0d0d16]">
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-divider">
            <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Experience
            </h2>
          </div>

          {/* Card */}
          <div className="card-shine group bg-[#12121d] border border-[#1e1b2e] hover:border-[#7c6af7]/40 rounded-2xl p-8 transition-all duration-300 hover:shadow-xl hover:shadow-[#7c6af7]/10">
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h3 className="text-xl font-bold text-white mb-1" style={{ fontFamily: 'Outfit, sans-serif' }}>
                  Software Development Intern
                </h3>
                <a href="https://settribe.com/" target="_blank" rel="noreferrer" className="text-[#7c6af7] font-semibold hover:text-[#a998ff] transition-colors text-sm">
                  @ SETTribe LLP ↗
                </a>
              </div>
              <div className="flex-shrink-0 text-right">
                <span className="tag-pill">Jan 2026 – Present</span>
                <p className="text-[#64748b] text-xs mt-2">On-site · Pune</p>
              </div>
            </div>

            <ul className="space-y-3 text-[#94a3b8] text-sm leading-relaxed mb-8">
              {[
                'Developing and maintaining frontend and backend features using Java Full Stack technologies.',
                'Currently working on live projects including TMS (Pandharkawda Tappal Management System), Meeting & Task Planner, and College Management System.',
                'Integrating REST APIs, managing MySQL databases, and performing Unit testing and bug fixing.',
                'Led a development sub-team to ensure timely delivery of sprint milestones.',
              ].map((point, i) => (
                <li key={i} className="flex items-start gap-3">
                  <span className="text-[#7c6af7] mt-1 text-xs flex-shrink-0">▹</span>
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-2">
              {['React.js', 'Java', 'Spring Boot', 'MySQL','Git'].map(tech => (
                <span key={tech} className="tag-pill">{tech}</span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Experience;
