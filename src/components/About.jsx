import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const techList = [
    'React.js', 'JavaScript (ES6+)',
    'Java', 'Spring Boot',
    'MySQL / PostgreSQL', 'Git & GitHub',
  ];

  const highlights = [
    { label: 'Internship', value: 'SETTribe LLP', sub: 'Software Developer' },
    { label: 'Degree', value: 'MCA', sub: 'Pune University' },
    
  ];

  return (
    <section id="about" className="py-16 px-5 sm:py-24 sm:px-8 lg:px-16 xl:px-20 bg-[#0a0a0f]">
      <div className="max-w-5xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="section-divider">
            <h2 className="text-2xl md:text-3xl font-bold text-white" style={{ fontFamily: 'Outfit, sans-serif' }}>
              About Me
            </h2>
          </div>

          {/* Highlight Stats */}
          <div className="grid grid-cols-3 gap-4 mb-10">
            {highlights.map((h, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="bg-[#12121d] border border-[#1e1b2e] rounded-xl px-5 py-4 hover:border-[#7c6af7]/40 transition-all duration-300"
              >
                <p className="text-xs text-[#475569] uppercase tracking-widest mb-1">{h.label}</p>
                <p className="text-white font-semibold text-sm" style={{ fontFamily: 'Outfit, sans-serif' }}>{h.value}</p>
                <p className="text-[#64748b] text-xs mt-0.5">{h.sub}</p>
              </motion.div>
            ))}
          </div>

          {/* Bio */}
          <div className="space-y-4 text-[#94a3b8] text-base leading-relaxed font-light max-w-3xl mb-10">
            <p>
              I'm <span className="text-white font-medium">Sakshi Dhope</span>, an aspiring software developer and{' '}
              <span className="text-[#a998ff] font-medium">MCA student</span> at Pune University, passionate about building
              scalable, user-friendly web applications that solve real-world problems.
            </p>
            <p>
              Currently gaining hands-on experience as a{' '}
              <span className="text-[#a998ff] font-medium">
                Software Development Intern at SETTribe LLP
              </span>
              , where I contribute to building production-ready applications using the <span className="text-white font-medium">Java Full Stack</span> and
              also support team coordination to ensure timely, quality project delivery.
            </p>
            <p>Here are the technologies I've been working with recently:</p>
          </div>

          {/* Tech Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 max-w-2xl">
            {techList.map((tech, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
                className="flex items-center gap-2 bg-[#12121d] border border-[#1e1b2e] hover:border-[#7c6af7]/40 rounded-lg px-3 py-2 transition-all duration-200 group"
              >
                <span className="text-[#7c6af7] text-xs group-hover:scale-125 transition-transform">▹</span>
                <span className="text-[#94a3b8] text-sm group-hover:text-white transition-colors font-mono">{tech}</span>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>
    </section>
  );
};

export default About;
