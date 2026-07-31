import React from 'react';
import { motion } from 'framer-motion';

const Education = () => {
  const education = [
    { degree: 'Master of Computer Application', institution: 'Pune University', period: 'Aug 2024 – Jul 2026' },
    { degree: 'Bachelor of Computer Application', institution: 'Pune University', period: 'Jul 2021 – Apr 2024', score: 'GPA: 8.54 / 10' },
    { degree: 'HSC (12th)', institution: 'Maharashtra Board', period: 'Jun 2020 – Apr 2021', score: '85.17%' },
    { degree: 'SSC (10th)', institution: 'Maharashtra Board', period: 'Jun 2018 – Apr 2019', score: '71.60%' },
  ];

  return (
    <section id="education" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0a0a0f]">
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-divider">
            <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Education
            </h2>
          </div>

          <div className="relative mt-8">
            {/* Vertical line */}
            <div className="absolute left-[5px] top-2 bottom-2 w-px bg-[#1e1b2e]" />
            <div className="space-y-8">
              {education.map((item, i) => (
                <motion.div
                  key={i}
                  className="relative pl-7 group"
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.1 }}
                >
                  <div className="absolute left-0 top-1.5 w-2.5 h-2.5 rounded-full border-2 border-[#7c6af7] bg-[#0a0a0f] group-hover:bg-[#7c6af7] transition-colors" />
                  <h4 className="text-base font-semibold text-white leading-snug">{item.degree}</h4>
                  <p className="text-sm text-[#64748b] mt-0.5">{item.institution}</p>
                  <div className="flex items-center gap-3 mt-1.5 flex-wrap">
                    <span className="text-xs text-[#475569] font-mono">{item.period}</span>
                    {item.score && (
                      <span className="tag-pill">{item.score}</span>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Education;
