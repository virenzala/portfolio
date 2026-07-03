import React from 'react';
import { Mail } from 'lucide-react';
import githubLogo from '../assets/github-logo.png';
import './Navigation.css';

const LinkedinIcon = ({ size = 20 }) => (
  <svg viewBox="0 0 24 24" width={size} height={size} stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

const Navigation = () => {
  return (
    <nav className="nav-container glass">
      <div className="nav-brand">
        <span className="logo-v">V</span>irensinh
      </div>
      <ul className="nav-links">
        <li><a href="#about">About</a></li>
        <li><a href="#skills">Skills</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#education">Education</a></li>
      </ul>
      <div className="nav-socials">
        <a href="https://github.com/virenzala" target="_blank" rel="noreferrer" aria-label="GitHub" style={{ display: 'flex', alignItems: 'center' }}>
          <img src={githubLogo} alt="GitHub" style={{ width: '26px', height: '26px', display: 'block', objectFit: 'contain' }} />
        </a>
        <a href="https://www.linkedin.com/in/virensinhzala" target="_blank" rel="noreferrer" aria-label="LinkedIn"><LinkedinIcon size={20} /></a>
        <a href="mailto:virensinhzala28@gmail.com" aria-label="Email"><Mail size={20} /></a>
      </div>
    </nav>
  );
};

export default Navigation;
