import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero-section" id="hero">
      <div className="container hero-container">
        <div className="hero-content reveal">
          <p className="hero-subtitle">Hello, I'm Virensinh Upendrasinh Zala</p>
          <h1 className="hero-title">
            <span className="text-gradient">Full-Stack Developer</span>
            <br />
            <span className="serif-title" style={{ fontSize: '0.6em' }}>AI , Frontend Developer  & 3D Web Systems | CS Engineer</span>
          </h1>
          <p className="hero-description">
            Specializing in AI-integrated platforms, real-time systems, and interactive 3D web applications.
          </p>
          <div className="hero-cta">
            <a href="#projects" className="btn btn-primary">View Projects</a>
            <a href="#contact" className="btn btn-secondary glass">Contact Me</a>
          </div>
        </div>

        <div className="hero-visual reveal">
          <div className="hero-video-container glass">
            <video
              className="hero-video"
              src="/hero-video.mp4"
              autoPlay
              loop
              muted
              playsInline
            />
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
