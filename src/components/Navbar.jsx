import React from 'react';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <div className="nav-logo">RAFAEL.</div>
      <div className="nav-links">
        <a href="#about" className="nav-item">About</a>
        <a href="#work" className="nav-item">Work</a>
        <a href="#contact" className="nav-item">Contact</a>
      </div>
    </nav>
  );
};

export default Navbar;
