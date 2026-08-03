import React, { useState, useEffect } from 'react';
import './Navbar.css';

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
    <nav className={`navbar ${scrolled ? 'scrolled' : 'transparent'}`}>
      <div className="navbar-container">
        <div className="navbar-inner">
          <div className="navbar-logo-container">
            <div className="navbar-logo-icon">
              {'</>'}
            </div>
            <span className="navbar-logo-text">
              Sakshi.dev
            </span>
          </div>
          <div className="navbar-links">
            {['About', 'Experience', 'Projects', 'Skills', 'Contact'].map((item, index) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                className="navbar-link"
              >
                <span className="navbar-link-num">0{index + 1}.</span>
                {item}
              </a>
            ))}
            <a 
              href="#" 
              className="navbar-resume"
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
