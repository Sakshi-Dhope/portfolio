import React, { useState } from 'react';

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Education', href: '#education' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Certificates', href: '#certificates' },
  { label: 'Contact', href: '#contact' },
];

const MobileNav = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="lg:hidden fixed top-0 left-0 right-0 z-50 bg-[#0a0a0f]/90 backdrop-blur-md border-b border-white/5 px-5 py-3.5 flex items-center justify-between">
      <a href="#hero" className="flex items-center gap-3">
        <div className="w-9 h-9 rounded-full overflow-hidden border border-[#7c6af7]/60 shadow-md">
          <img
            src="/profile.jpg.jpeg"
            alt="Sakshi Dhope"
            className="w-full h-full object-cover object-top"
            onError={e => {
              e.target.src = 'https://placehold.co/100x100/18181b/7c6af7?text=SD';
            }}
          />
        </div>
        <span className="text-base font-bold text-white tracking-tight" style={{fontFamily: 'Outfit, sans-serif'}}>
          Sakshi Dhope<span className="text-[#7c6af7]">.</span>
        </span>
      </a>
      <button onClick={() => setOpen(!open)} className="text-[#94a3b8] hover:text-white transition-colors p-1">
        {open ? (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
        ) : (
          <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
        )}
      </button>
      {open && (
        <div className="absolute top-full left-0 right-0 bg-[#0d0d16] border-b border-white/5 py-4 px-5 flex flex-col gap-2 shadow-2xl">
          <div className="flex items-center gap-3 pb-3 mb-2 border-b border-white/5">
            <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-[#7c6af7]">
              <img
                src="/profile.jpg.jpeg"
                alt="Sakshi Dhope"
                className="w-full h-full object-cover object-top"
                onError={e => {
                  e.target.src = 'https://placehold.co/100x100/18181b/7c6af7?text=SD';
                }}
              />
            </div>
            <div>
              <h3 className="text-white font-bold text-sm" style={{fontFamily: 'Outfit, sans-serif'}}>Sakshi Dhope</h3>
              <p className="text-xs text-[#94a3b8]">MCA Student & Developer</p>
            </div>
          </div>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="py-2 text-[#94a3b8] hover:text-white text-sm font-medium transition-colors">
              {link.label}
            </a>
          ))}
          <a href="#" className="mt-3 py-2.5 text-center text-sm font-semibold text-white bg-[#7c6af7] rounded-lg hover:bg-[#6857e8] transition-colors">
            Download Resume
          </a>
        </div>
      )}
    </div>
  );
};

export default MobileNav;
