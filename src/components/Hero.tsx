import { motion } from 'framer-motion';
import { Download, ChevronDown } from 'lucide-react';
import './Hero.css';

export default function Hero() {
  return (
    <section id="hero" className="hero-section">
      <div className="container hero-content">
        <motion.div
           style={{ maxWidth: '800px', margin: '0 auto', textAlign: 'center' }}
           initial={{ opacity: 0, y: 30 }}
           animate={{ opacity: 1, y: 0 }}
           transition={{ duration: 0.8 }}
        >
          <span className="hero-subtitle">Hello, I'm</span>
          <h1 className="hero-title">Anton <span className="gradient-text">George</span></h1>
          <h2 className="hero-roles">Full-Stack Engineer & AI Researcher</h2>
          
          <p className="hero-description">
            MSCS student at USC focused on scalable distributed systems, RESTful APIs, and machine learning pipelines. 
            I build high-availability software at scale.
          </p>

          <div className="hero-cta">
            <a href="#projects" className="btn-primary" style={{ padding: '14px 32px', fontSize: '1.1rem' }}>
              View My Work
            </a>
            <a href="https://drive.google.com/file/d/1-oafxq37uJYd6gJogvKEpaGQz71y--2M/view?usp=sharing" className="btn-secondary">
              <Download size={20} />
              Resume
            </a>
          </div>
        </motion.div>
      </div>

      <motion.div 
        className="scroll-indicator"
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 1.5 }}
      >
        <ChevronDown size={32} color="var(--text-secondary)" />
      </motion.div>
    </section>
  );
}
