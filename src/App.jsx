import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Education from './components/Education';
import Contact from './components/Contact';
import { useScrollReveal } from './hooks/useScrollReveal';
import './App.css';

function App() {
  // Initialize scroll animations
  useScrollReveal();

  return (
    <div className="app-wrapper">
      <Navigation />
      <Hero />
      <About />
      <Education />
      <Skills />
      <Projects />
      <Contact />
    </div>
  );
}

export default App;
