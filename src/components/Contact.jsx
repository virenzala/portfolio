import React from 'react';
import './Contact.css';
import { Mail, ArrowRight, ExternalLink } from 'lucide-react';

const Contact = () => {
  return (
    <section className="contact-section" id="contact">
      <div className="container">
        <div className="contact-card card reveal glass">
          <h2 className="contact-title">Let's create something <span className="serif-title text-gradient">extraordinary</span> together.</h2>
          
          <div className="contact-info">
            <a href="mailto:virensinhzala28@gmail.com" className="contact-email">
              virensinhzala28@gmail.com <ArrowRight size={20} />
            </a>
            <p className="contact-phone">+91 8200630923</p>
            <div className="social-links" style={{ display: 'flex', gap: '16px', marginTop: '24px' }}>
              <a href="https://linkedin.com/in/virensinh-zala-3a42202b8" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ExternalLink size={24} /> LinkedIn
              </a>
              <a href="https://github.com/virenzala" target="_blank" rel="noreferrer" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <ExternalLink size={24} /> GitHub
              </a>
            </div>
          </div>
        </div>
        
        <footer className="footer reveal">
          <p>&copy; {new Date().getFullYear()} Virensinh Upendrasinh Zala. All rights reserved.</p>
        </footer>
      </div>
    </section>
  );
};

export default Contact;
