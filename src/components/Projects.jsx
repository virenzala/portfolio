import React, { useState } from 'react';
import './Projects.css';
import { ExternalLink, X } from 'lucide-react';
import airpodImg from '../../photo/air pod.png';
import chocolateImg from '../../photo/choclotae.png';
import dimensionXImg from '../../photo/dimension-x.png';
import motionDetectionImg from '../../photo/motion-detection.png';
import hackhubImg from '../../photo/hackhub.png';
import interstellarImg from '../../photo/interstellar.png';
import apexBankImg from '../../photo/apex-bank.png';
import renteaseImg from '../../photo/rentease.png';
import packcraftImg from '../../photo/packcraft.png';

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null);

  const projects = [
    {
      title: "PackCraft",
      subtitle: "B2B Custom Packaging Platform",
      link: "https://custom-box-packaging-website.vercel.app/",
      description: "PackCraft is a modern full-stack B2B web application that enables businesses to configure, quote, order, and manage custom packaging through a streamlined digital platform. The application supports custom packaging products such as mailer boxes, retail packaging, food-safe containers, and corrugated shipping boxes with real-time customization and order management.",
      tags: ["Laravel 12", "PHP", "Blade", "Tailwind CSS v4", "PostgreSQL", "Vercel", "RBAC", "AWS"],
      color: "var(--color-accent-2)",
      image: packcraftImg,
      features: [
        "Interactive quote engine with custom dimensions, material selection, printing options, and premium finishing choices.",
        "Secure Customer and Admin dashboards with Role-Based Access Control (RBAC).",
        "Complete order lifecycle management, including quote requests, production tracking, invoice management, and order history.",
        "Lead management tools with Excel/CSV export functionality for business operations.",
        "Responsive, modern UI using Tailwind CSS v4 with dynamic product galleries and optimized user experience.",
        "Integrated CAPTCHA protection and secure authentication to prevent spam and unauthorized access.",
        "Deployed in a serverless environment with production-ready configurations and optimized database connectivity."
      ],
      highlights: [
        "Full-stack B2B SaaS architecture",
        "Serverless deployment on Vercel",
        "PostgreSQL database hosted on Supabase",
        "Responsive and mobile-friendly design",
        "Secure authentication and role-based authorization",
        "Production-ready application with scalable architecture"
      ]
    },
    {
      title: "RentEase",
      subtitle: "Premium Furniture & Appliance Rental Platform",
      link: "https://renteasefurniture.vercel.app/",
      description: "A premium full-stack rental platform streamlining furniture and appliance leasing. Features flexible tenure-based plans, active lease management, multi-role JWT authentication, custom Vercel routing, and reliable MongoDB DNS fallback handling.",
      tags: ["Next.js", "Tailwind CSS", "Node.js", "Express.js", "MongoDB"],
      color: "var(--color-accent-1)",
      image: renteaseImg,
      features: [
        "Flexible tenure-based rental plans allowing customized lease lengths.",
        "Interactive dashboard for tracking active leases, payments, and contract status.",
        "Multi-role JWT authentication for secure client portals and administrative overrides.",
        "Optimized client-side routing on Next.js with custom Vercel configuration.",
        "Robust MongoDB connection pooling with DNS fallback strategies for maximum uptime."
      ],
      highlights: [
        "Full-stack furniture & appliance subscription model",
        "Vercel-optimized routing configurations",
        "Resilient MongoDB connectivity under failover conditions",
        "Modern clean UX/UI custom styled with Tailwind CSS"
      ]
    },
    {
      title: "AirPods Max Landing Page",
      subtitle: "Sound, Perfected",
      link: "https://airpodpromaxheadphone.netlify.app/",
      description: "A premium, fully responsive landing page for Apple AirPods Max featuring high-fidelity audio showcases, smooth scroll animations, and an interactive color switcher.",
      tags: ["React", "Next.js", "Tailwind CSS", "Framer Motion"],
      color: "var(--color-accent-3)",
      image: airpodImg,
      features: [
        "High-fidelity interactive 3D-like showcase of headphone features.",
        "Smooth page scroll transitions and entrance animations powered by Framer Motion.",
        "Real-time color switcher dynamically rendering corresponding color models.",
        "Fully optimized mobile-first layout with high-resolution assets."
      ],
      highlights: [
        "Immersive interactive marketing page",
        "High-performance assets and rendering",
        "Vibrant CSS styling with custom animations",
        "Responsive layout adapting perfectly from mobile to ultra-wide displays"
      ]
    },
    {
      title: "Apex Enterprise Portal",
      subtitle: "Corporate Treasury & Commercial Banking",
      link: "https://apexbankk.netlify.app/",
      description: "An industrial-grade banking portal for liquidity management, cash flow forecasting, multi-currency corporate banking operations, and Maker-Checker approvals.",
      tags: ["Angular", "TypeScript", "RxJS", "Tailwind CSS"],
      color: "var(--color-accent-1)",
      image: apexBankImg,
      features: [
        "Liquidity management and cash flow forecasting visualizations.",
        "Multi-currency transaction processing with real-time conversion rates.",
        "Maker-Checker workflow authorization system to prevent fraudulent transactions.",
        "Highly responsive dashboards built on Angular with RxJS state management."
      ],
      highlights: [
        "Industrial-grade commercial banking architecture",
        "Strict maker-checker security protocols",
        "RxJS reactive stream integration for real-time updates",
        "Tailwind-designed sleek financial panels"
      ]
    },
    {
      title: "HackHub",
      subtitle: "Hackathon Collaboration Platform",
      link: "https://hackhubbb.netlify.app",
      description: "Built a self-hosted platform for hackathon team formation with real-time chat and kanban boards via WebSockets.",
      tags: ["React.js", "Node.js", "Express.js", "MongoDB"],
      color: "var(--color-accent-1)",
      image: hackhubImg,
      features: [
        "Real-time team formation and collaborative matching algorithms.",
        "Live instant messaging and group channels powered by WebSockets.",
        "Interactive Kanban board for task tracking within team projects.",
        "Hackathon event registration and management portal."
      ],
      highlights: [
        "Self-hosted real-time collaborative workspace",
        "WebSocket-driven instant communication",
        "Visual team productivity tracking",
        "Scalable Node/Express API with MongoDB backend"
      ]
    },
    {
      title: "Interstellar Themed Website",
      subtitle: "Cinematic Interactive Experience",
      link: "https://interstellarrrr.netlify.app",
      description: "Cinematic, space-themed interactive website focused on animations, visual storytelling, and smooth UI/UX.",
      tags: ["HTML", "CSS", "JavaScript"],
      color: "var(--text-muted)",
      image: interstellarImg,
      features: [
        "Stunning space-themed aesthetic inspired by the movie Interstellar.",
        "Deep cinematic audio and visual cues synced with user scroll position.",
        "Custom pure CSS and vanilla JavaScript keyframe scroll animations.",
        "Smooth navigation transitions across science and timeline pages."
      ],
      highlights: [
        "Cinematic storytelling through web interaction",
        "High-fidelity visual design without heavy framework overhead",
        "Rich audio-visual immersion"
      ]
    },
    {
      title: "Motion Detection System",
      subtitle: "Real-time Computer Vision",
      link: "#",
      description: "Built a real-time motion detection application using Python and OpenCV.",
      tags: ["Python", "OpenCV"],
      color: "var(--text-secondary)",
      image: motionDetectionImg,
      features: [
        "Real-time camera feed analysis with motion detection tracking overlays.",
        "Background subtraction algorithms to identify moving objects dynamically.",
        "Custom detection area masking to avoid false-positives from static movement.",
        "Auto-saving footage clips upon detected movements."
      ],
      highlights: [
        "Optimized Computer Vision pipeline using OpenCV",
        "Real-time detection and feed processing",
        "Lightweight script deployable on Raspberry Pi"
      ]
    },
    {
      title: "Dimension-X",
      subtitle: "AI-Powered 2D-to-3D Generation Platform",
      link: "https://dimensionxx.netlify.app",
      description: "Built an AI web app that converts 2D images into interactive 3D models using external APIs to generate .GLB assets. Developed an interactive 3D viewer with orbit/zoom controls using Three.js and React Three Fiber.",
      tags: ["Next.js", "TypeScript", "Tailwind CSS", "Zustand", "React Three Fiber"],
      color: "var(--color-accent-2)",
      image: dimensionXImg,
      features: [
        "AI model integration that translates uploaded 2D images into 3D .GLB assets.",
        "Immersive interactive 3D viewer with zoom, orbit, and pan controls.",
        "Zustand state store for managing model generation progress and viewer states.",
        "Fully optimized React Three Fiber canvas handling lighting, shadows, and glTF loading."
      ],
      highlights: [
        "Next-generation 2D to 3D generation platform",
        "Interactive 3D viewing environment",
        "Zustand-powered scalable client state",
        "Elegant layout using Tailwind CSS"
      ]
    }
  ];

  return (
    <section className="projects-section" id="projects">
      <div className="container">
        <h2 className="section-title reveal">
          <span className="serif-title">Selected</span> Works
        </h2>
        
        <div className="projects-grid">
          {projects.map((project, index) => (
            <div className="project-card card reveal" key={index}>
              <div className="project-visual" style={{ backgroundColor: project.color }}>
                {project.image ? (
                  <img src={project.image} alt={project.title} className="project-image" />
                ) : (
                  <div className="visual-placeholder">
                    {project.title.substring(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="project-info">
                <h3>{project.title}</h3>
                <h4>{project.subtitle}</h4>
                <p className="project-card-desc">{project.description}</p>
                <div className="project-tags">
                  {project.tags.slice(0, 4).map((tag, idx) => (
                    <span key={idx}>{tag}</span>
                  ))}
                  {project.tags.length > 4 && <span>+{project.tags.length - 4} More</span>}
                </div>
                <div className="project-actions">
                  <button className="btn btn-secondary glass btn-sm" onClick={() => setSelectedProject(project)}>
                    View Details
                  </button>
                  {project.link !== '#' && (
                    <a href={project.link} target="_blank" rel="noreferrer" className="project-link">
                      View Live <ExternalLink size={16} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Project Details Modal */}
      {selectedProject && (
        <div className="project-modal-overlay" onClick={() => setSelectedProject(null)}>
          <div className="project-modal-content card" onClick={(e) => e.stopPropagation()}>
            <button className="project-modal-close" onClick={() => setSelectedProject(null)} aria-label="Close details">
              <X size={20} />
            </button>
            <div className="project-modal-grid">
              <div className="project-modal-visual" style={{ backgroundColor: selectedProject.color }}>
                {selectedProject.image ? (
                  <img src={selectedProject.image} alt={selectedProject.title} />
                ) : (
                  <div className="visual-placeholder">
                    {selectedProject.title.substring(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="project-modal-body">
                <h3>{selectedProject.title}</h3>
                <h4>{selectedProject.subtitle}</h4>
                
                <div className="project-modal-section">
                  <h5>Description</h5>
                  <p>{selectedProject.description}</p>
                </div>

                {selectedProject.features && (
                  <div className="project-modal-section">
                    <h5>Key Features</h5>
                    <ul className="modal-list">
                      {selectedProject.features.map((feature, i) => (
                        <li key={i}>{feature}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {selectedProject.highlights && (
                  <div className="project-modal-section">
                    <h5>Highlights</h5>
                    <ul className="modal-list">
                      {selectedProject.highlights.map((highlight, i) => (
                        <li key={i}>{highlight}</li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="project-modal-section">
                  <h5>Tech Stack</h5>
                  <div className="project-tags">
                    {selectedProject.tags.map((tag, idx) => (
                      <span key={idx}>{tag}</span>
                    ))}
                  </div>
                </div>

                <div className="project-modal-footer">
                  {selectedProject.link !== '#' && (
                    <a href={selectedProject.link} target="_blank" rel="noreferrer" className="btn btn-primary">
                      View Live Site <ExternalLink size={16} />
                    </a>
                  )}
                  <button className="btn btn-secondary glass" onClick={() => setSelectedProject(null)}>
                    Close
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Projects;

