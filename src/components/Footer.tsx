import { Terminal, Users, Mail, Phone } from 'lucide-react';
import './Footer.css';

export default function Footer() {
  return (
    <footer className="footer section">
      <div className="container footer-content">
        <h2 className="footer-title">Let's <span className="gradient-text">Connect</span></h2>
        
        <div className="footer-links">
          <a href="mailto:antongeorge1203@gmail.com" className="footer-link glass-panel">
            <Mail size={24} />
            <span>antongeorge1203@gmail.com</span>
          </a>
          <a href="tel:+12132745296" className="footer-link glass-panel">
            <Phone size={24} />
            <span>+1 (213) 274-5296</span>
          </a>
          <a href="https://linkedin.com/in/antongeo" target="_blank" rel="noreferrer" className="footer-link glass-panel">
            <Users size={24} />
            <span>LinkedIn</span>
          </a>
          <a href="https://github.com/antongeorge03" className="footer-link glass-panel">
            <Terminal size={24} />
            <span>GitHub</span>
          </a>
        </div>
        
        <p className="footer-cr">© {new Date().getFullYear()} Anton George. All rights reserved.</p>
      </div>
    </footer>
  );
}
