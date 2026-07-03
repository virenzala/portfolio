import React, { useState } from 'react';
import './Education.css';

const certificatesData = [
  {
    name: "Introduction to Selenium 4 — Simplilearn",
    type: "image",
    file: "/certificates/Introduction to Selenium 4.png"
  },
  {
    name: "Introduction to Software Testing — Simplilearn",
    type: "image",
    file: "/certificates/Introduction to Software Testing.png"
  },
  {
    name: "Claude 101 — Anthropic",
    type: "image",
    file: "/certificates/Claude 101.png"
  },
  {
    name: "AI Fluency: Framework & Foundations — Anthropic",
    type: "image",
    file: "/certificates/AI Fluency.png"
  },
  {
    name: "Google Analytics Certification",
    type: "image",
    file: "/certificates/Google Analytics Certification.png"
  },
  {
    name: "Project Management — LearnTube.ai",
    type: "image",
    file: "/certificates/Project Management Assessment — LearnTube.ai.jpg"
  },
  {
    name: "Blockchain Basics",
    type: "pdf",
    file: "/certificates/virensinh  zala Blockchain Basics.pdf"
  },
  {
    name: "Big Data Tools — Simplilearn",
    type: "pdf",
    file: "/certificates/Introduction to Big Data Tools for Beginners.pdf"
  }
];

const Education = () => {
  const [selectedCert, setSelectedCert] = useState(null);

  const openCert = (cert) => setSelectedCert(cert);
  const closeCert = () => setSelectedCert(null);

  return (
    <section className="education-section" id="education">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="serif-title">Education</span> & Journey
        </h2>

        <div className="timeline reveal">

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content card">
              <div className="timeline-date">2022 — 2026</div>
              <h3>B.Tech in Computer Science</h3>
              <h4>ITM SLS Baroda University, Vadodara</h4>
              <p>CGPA: 8.0/10.0</p>
              <div className="timeline-tags">
                <span>Data Structures</span>
                <span>Web Development</span>
                <span>SDLC</span>
                <span>UI/UX Principles</span>
                <span>Testing</span>
              </div>
            </div>
          </div>

          <div className="timeline-item">
            <div className="timeline-dot"></div>
            <div className="timeline-content card">
              <h3>Certifications</h3>
              <ul className="cert-list">
                {certificatesData.map((cert, index) => (
                  <li key={index} onClick={() => openCert(cert)}>
                    <span>{cert.name}</span>
                    <span className="view-cert-btn">View</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {selectedCert && (
        <div className="cert-modal-overlay" onClick={closeCert}>
          <div className="cert-modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-modal-btn" onClick={closeCert}>&times;</button>
            {selectedCert.type === 'image' ? (
              <img src={selectedCert.file} alt={selectedCert.name} />
            ) : (
              <iframe src={selectedCert.file} title={selectedCert.name} style={{ width: '80vw', height: '80vh', maxWidth: '800px', border: 'none', backgroundColor: '#fff', borderRadius: '8px' }} />
            )}
            <h3 className="cert-modal-title">{selectedCert.name}</h3>
          </div>
        </div>
      )}
    </section>
  );
};

export default Education;
