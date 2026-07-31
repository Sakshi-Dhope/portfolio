import React, { useState, useEffect } from 'react';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed w-full top-0 z-50 transition-all duration-300 ${
      scrolled ? 'bg-[#09090b]/80 backdrop-blur-md border-b border-[#27272a] py-4' : 'bg-transparent py-6'
    }`}>
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#14b8a6] to-[#6366f1] flex items-center justify-center font-mono font-bold text-white shadow-lg shadow-[#14b8a6]/20">
              {'</>'}
            </div>
            <span className="text-xl font-bold tracking-tight text-white">
              Sakshi.dev
            </span>
          </div>
          <div className="hidden md:flex items-center space-x-8 font-mono text-sm">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="text-[#a1a1aa] hover:text-white transition-colors flex items-center gap-1 group"
              >
                <span className="text-[#14b8a6] opacity-50 group-hover:opacity-100">0{index + 1}.</span>
                {item}
              </a>
            ))}
            <a 
              href="#" 
              className="px-4 py-2 text-[#14b8a6] border border-[#14b8a6]/50 rounded hover:bg-[#14b8a6]/10 transition-all"
            >
              Resume
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
