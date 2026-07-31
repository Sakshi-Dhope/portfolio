import React, { useState, useEffect } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

const Sidebar = () => {
  const [active, setActive] = useState('');

  useEffect(() => {
    const sections = navLinks.map(l => document.querySelector(l.href));
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { threshold: 0.3 }
    );
    sections.forEach(s => s && observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <aside className="sidebar">
      {/* Top: Name & Title */}
      <div>
        <a href="#hero" className="block mb-8 group">
          <div className="relative w-16 h-16 rounded-full overflow-hidden mb-4 border-2 border-[#7c6af7]/50 group-hover:border-[#7c6af7] transition-all shadow-lg shadow-[#7c6af7]/20">
            <img
              src="/profile.jpg.jpeg"
              alt="Sakshi Dhope"
              className="w-full h-full object-cover object-top"
              onError={e => {
                e.target.src = 'https://placehold.co/200x200/18181b/7c6af7?text=SD';
              }}
            />
          </div>
          <h1 className="text-2xl font-bold text-white group-hover:text-[#a998ff] transition-colors" style={{fontFamily: 'Outfit, sans-serif'}}>
            Sakshi Dhope
          </h1>
          <p className="text-sm text-[#94a3b8] mt-1 font-medium">MCA Student & Developer</p>
          <p className="text-xs text-[#64748b] mt-0.5">Pune, Maharashtra</p>
        </a>

        {/* Nav Links */}
        <nav className="space-y-1 mt-6">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-all duration-200 group ${
                active === link.href.slice(1)
                  ? 'bg-[#1a1530] text-[#a998ff]'
                  : 'text-[#94a3b8] hover:text-white hover:bg-white/5'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full transition-all duration-200 ${
                active === link.href.slice(1)
                  ? 'bg-[#7c6af7] scale-125'
                  : 'bg-[#334155] group-hover:bg-[#7c6af7]'
              }`}></span>
              {link.label}
            </a>
          ))}
        </nav>
      </div>

      {/* Bottom: Social Links */}
      <div>
        <a
          href="#"
          className="block w-full text-center py-2.5 px-4 mb-6 text-sm font-semibold text-white bg-[#7c6af7] hover:bg-[#6857e8] rounded-lg transition-colors shadow-lg shadow-[#7c6af7]/20"
        >
          Download Resume
        </a>
        <div className="flex items-center gap-4 justify-center">
          {/* GitHub */}
          <a href="https://github.com/Sakshi-Dhope" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4"/><path d="M9 18c-4.51 2-5-2-7-2"/></svg>
          </a>
          {/* LinkedIn */}
          <a href="https://www.linkedin.com/in/sakshidhope" target="_blank" rel="noreferrer" className="text-[#64748b] hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect width="4" height="12" x="2" y="9"/><circle cx="4" cy="4" r="2"/></svg>
          </a>
          {/* Email */}
          <a href="mailto:sakshidhope10@gmail.com" className="text-[#64748b] hover:text-white transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/></svg>
          </a>
        </div>
        <p className="text-center text-[#334155] text-xs mt-6">© 2025 Sakshi Dhope</p>
      </div>
    </aside>
  );
};

export default Sidebar;
