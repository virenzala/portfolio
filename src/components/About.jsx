import React from 'react';
import './About.css';
import { Target, Lightbulb, Zap } from 'lucide-react';

const About = () => {
  return (
    <section className="about-section" id="about">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="serif-title">About</span> Me
        </h2>

        <div className="about-grid">
          <div className="about-text-column reveal">
            <p className="about-lead">
              Final-year Computer Science Engineering student (graduating 2026) with hands-on experience building AI-integrated platforms, real-time web systems, and immersive 3D web applications.
            </p>
            <p>
              Proficient in modern full-stack technologies with a strong focus on clean UI/UX and scalable architectures. Eager to contribute as a fresher in a growth-oriented engineering team.
            </p>
          </div>

          <div className="about-cards-column reveal">
            <div className="card feature-card">
              <div className="feature-icon"><Zap size={24} /></div>
              <h3>Real-Time Systems</h3>
              <p>Developing low-latency applications with WebSockets and reactive state management.</p>
            </div>

            <div className="card feature-card" style={{ marginTop: '40px' }}>
              <div className="feature-icon"><Target size={24} /></div>
              <h3>AI API Integration</h3>
              <p>Leveraging powerful AI models seamlessly within fluid web interfaces.</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
