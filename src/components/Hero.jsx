import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  const [text, setText] = useState('');
  const titles = ['Software Developer','Full Stack Developer', 'Java Developer', 'React Developer', 'MCA Student'];
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    let i = 0;
    let currentTitle = titles[titleIndex];
    setText('');
    const type = setInterval(() => {
      if (i <= currentTitle.length) {
        setText(currentTitle.slice(0, i));
        i++;
      } else {
        clearInterval(type);
        setTimeout(() => {
          setTitleIndex(prev => (prev + 1) % titles.length);
        }, 2000);
      }
    }, 80);
    return () => clearInterval(type);
  }, [titleIndex]);

  return (
    <section id="hero" className="min-h-screen flex items-center px-5 sm:px-8 lg:px-16 xl:px-20 pt-24 lg:pt-0 relative overflow-hidden">
      {/* Background blobs */}
      <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-[#7c6af7]/10 blur-[100px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#7c6af7]/5 blur-[120px] pointer-events-none" />

      <div className="max-w-5xl w-full relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="flex flex-col-reverse lg:grid lg:grid-cols-[1fr_auto] gap-10 lg:gap-16 items-center"
        >
          {/* Text */}
          <div>
            <p className="text-[#7c6af7] font-medium mb-4 tracking-wide text-sm">👋 Hi there, I'm</p>
            <h1
              className="text-4xl sm:text-6xl xl:text-7xl font-extrabold text-white mb-4 leading-tight"
              style={{ fontFamily: 'Outfit, sans-serif' }}
            >
              Sakshi Dhope
            </h1>
            <div className="text-xl sm:text-3xl xl:text-4xl font-semibold text-[#94a3b8] mb-6 sm:mb-8 h-10 sm:h-12 flex items-center">
              <span className="typing-cursor">{text}</span>
            </div>
            <p className="text-[#64748b] text-base sm:text-lg max-w-2xl leading-relaxed mb-8 sm:mb-10">
              Aspiring Software Developer and MCA student with hands-on internship experience in developing full-stack web applications using Java, Spring Boot, React.js, JavaScript, HTML, CSS, MySQL, PostgreSQL, and Git. Also contributed to team coordination and development activities to support timely and quality project delivery.
            </p>
            <div className="flex flex-wrap gap-4">
              <a
                href="#projects"
                className="px-7 py-3 bg-[#7c6af7] hover:bg-[#6857e8] text-white font-semibold rounded-full transition-all shadow-lg shadow-[#7c6af7]/30 hover:shadow-[#7c6af7]/50 hover:-translate-y-0.5"
              >
                View Projects
              </a>
              <a
                href="#contact"
                className="px-7 py-3 text-[#94a3b8] border border-[#27272a] hover:border-[#7c6af7] hover:text-[#a998ff] font-semibold rounded-full transition-all hover:-translate-y-0.5"
              >
                Get in Touch
              </a>
            </div>
          </div>

          {/* Photo */}
          <div className="flex justify-center lg:justify-end w-full">
            <div className="relative group">
              {/* Accent ring */}
              <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#7c6af7] to-[#a998ff] opacity-30 blur-sm group-hover:opacity-60 transition-opacity duration-500" />
              <div className="relative w-56 h-64 sm:w-72 sm:h-80 xl:w-80 xl:h-96 rounded-3xl overflow-hidden bg-[#18181b] shadow-2xl">
                <img
                  src="/profile.jpg.jpeg"
                  alt="Sakshi Dhope"
                  className="w-full h-full object-cover object-top"
                  onError={e => {
                    e.target.src =
                      'https://placehold.co/600x800/18181b/7c6af7?text=Add+profile.jpg';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0a0a0f]/50 to-transparent pointer-events-none" />
              </div>
            </div>
          </div>
        </motion.div>

        {/* Scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#334155] text-xs"
        >
          <span>scroll</span>
          <div className="w-px h-10 bg-gradient-to-b from-[#334155] to-transparent animate-pulse" />
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
