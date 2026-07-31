import React from 'react';
import { motion } from 'framer-motion';

const skillCategories = [
  {
    title: 'Frontend',
    color: '#a998ff',
    icon: '🎨',
    skills: ['HTML5','CSS3','React.js','JavaScript','Tailwind CSS'],
  },
  {
    title: 'Backend',
    color: '#7c6af7',
    icon: '⚙️',
    skills: ['Java', 'Spring Boot'],
  },
  {
    title: 'Tools',
    color: '#64b5f6',
    icon: '🛠️',
    skills: ['Git', 'GitHub', 'VS Code', 'DBeaver', 'Render','STS'],
  },
  {
    title: 'Soft Skills',
    color: '#81c784',
    icon: '🤝',
    skills: ['Team Lead', 'Project Management', 'Time Management', 'Problem Solving'],
  },
];

const Skills = () => {
  return (
    <section id="skills" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0d0d16]">
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-divider">
            <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              Skills
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-8">
            {skillCategories.map((cat, ci) => (
              <motion.div
                key={ci}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: ci * 0.1 }}
                className="bg-[#12121d] border border-[#1e1b2e] rounded-2xl p-6 hover:border-[#7c6af7]/30 transition-all duration-300"
              >
                {/* Category Header */}
                <div className="flex items-center gap-2 mb-4">
                  <span className="text-lg">{cat.icon}</span>
                  <h3
                    className="text-xs font-semibold uppercase tracking-widest"
                    style={{ color: cat.color }}
                  >
                    {cat.title}
                  </h3>
                </div>

                {/* Skills Badges */}
                <div className="flex flex-wrap gap-2">
                  {cat.skills.map((skill, si) => (
                    <motion.span
                      key={si}
                      initial={{ opacity: 0, scale: 0.85 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      viewport={{ once: true }}
                      transition={{ duration: 0.3, delay: si * 0.05 }}
                      className="px-3 py-1.5 rounded-lg text-sm font-medium text-[#c4c4d4] bg-[#1a1a2e] border border-[#2a2a40] hover:border-[#7c6af7]/60 hover:text-white hover:bg-[#1e1b2e] transition-all duration-200 cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default Skills;
