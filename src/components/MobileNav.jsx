import React, { useState } from 'react';
import './MobileNav.css';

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
    <div className="mobile-nav">
      <div className="mobile-nav-header">
        <a href="#hero" className="mobile-nav-logo">
          <div className="mobile-nav-img-wrapper">
            <img
              src="/profile.jpg.jpeg"
              alt="Sakshi Dhope"
              className="mobile-nav-img"
              onError={e => {
                e.target.src = 'https://placehold.co/100x100/18181b/7c6af7?text=SD';
              }}
            />
          </div>
          <span className="mobile-nav-title">
            Sakshi Dhope<span className="mobile-nav-dot">.</span>
          </span>
        </a>
        <button onClick={() => setOpen(!open)} className="mobile-nav-toggle">
          {open ? (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>
          ) : (
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="4" y1="12" x2="20" y2="12"/><line x1="4" y1="6" x2="20" y2="6"/><line x1="4" y1="18" x2="20" y2="18"/></svg>
          )}
        </button>
      </div>
      {open && (
        <div className="mobile-nav-menu">
          <div className="mobile-nav-profile">
            <div className="mobile-nav-profile-img-wrapper">
              <img
                src="/profile.jpg.jpeg"
                alt="Sakshi Dhope"
                className="mobile-nav-img"
                onError={e => {
                  e.target.src = 'https://placehold.co/100x100/18181b/7c6af7?text=SD';
                }}
              />
            </div>
            <div>
              <h3 className="mobile-nav-profile-name">Sakshi Dhope</h3>
              <p className="mobile-nav-profile-title">MCA Student & Developer</p>
            </div>
          </div>
          {navLinks.map(link => (
            <a key={link.href} href={link.href} onClick={() => setOpen(false)} className="mobile-nav-link">
              {link.label}
            </a>
          ))}
          <a href="#" className="mobile-nav-resume">
            Download Resume
          </a>
        </div>
      )}
    </div>
  );
};

export default MobileNav;
