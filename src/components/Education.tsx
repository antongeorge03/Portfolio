import { motion } from 'framer-motion';
import { GraduationCap, Award, BookOpen } from 'lucide-react';
import './Education.css';

export default function Education() {
  return (
    <section id="education" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <div className="edu-grid">
          
          <div className="edu-column">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              <span className="gradient-text">Education</span>
            </h2>
            
            <div className="edu-cards">
              <div className="edu-card glass-panel">
                <div className="edu-header">
                  <div className="edu-icon"><GraduationCap size={24} /></div>
                  <span className="edu-date">Aug 2025 – May 2027</span>
                </div>
                <h3 className="edu-degree">Master of Science in Computer Science</h3>
                <h4 className="edu-school">University of Southern California <span className="edu-loc">— Los Angeles, CA</span></h4>
                <p className="edu-gpa">GPA: 3.5/4.0</p>
                <div className="edu-details">
                  <strong>Relevant Coursework:</strong> Analysis of Algorithms, Database Systems, Machine Learning, Natural Language Processing
                </div>
              </div>

              <div className="edu-card glass-panel">
                <div className="edu-header">
                  <div className="edu-icon"><GraduationCap size={24} /></div>
                  <span className="edu-date">Aug 2021 – May 2025</span>
                </div>
                <h3 className="edu-degree">Bachelor of Engineering, Computer Engineering</h3>
                <h4 className="edu-school">University of Mumbai – Thadomal Shahani Engineering College <span className="edu-loc">— Mumbai, India</span></h4>
                <p className="edu-gpa">CGPA: 8.88/10</p>
              </div>
            </div>
          </div>

          <div className="edu-column">
            <h2 className="section-title" style={{ textAlign: 'left', marginBottom: '2rem' }}>
              Publications & <span className="gradient-text">Leadership</span>
            </h2>

            <div className="edu-cards">
              <div className="edu-card glass-panel">
                <div className="edu-header">
                  <div className="edu-icon"><BookOpen size={24} /></div>
                  <span className="edu-date">2024</span>
                </div>
                <h3 className="edu-degree">Analysis of Image Encryption Using Triple DES</h3>
                <h4 className="edu-school">Published – IJRASET</h4>
                <p className="edu-desc" style={{ marginTop: '12px' }}>
                  Peer-reviewed research analyzing Triple DES cryptographic algorithms for image encryption, 
                  addressing data security threats in visual data transmission; cited in subsequent cybersecurity coursework.
                </p>
              </div>

              <div className="edu-card glass-panel">
                <div className="edu-header">
                  <div className="edu-icon"><Award size={24} /></div>
                  <span className="edu-date">2022 – 2024</span>
                </div>
                <h3 className="edu-degree">Innovation Coordinator & IPR Coordinator</h3>
                <h4 className="edu-school">Institute's Innovation Council, TSEC</h4>
                <p className="edu-desc" style={{ marginTop: '12px' }}>
                  Led cross-institutional technology and entrepreneurship events in collaboration with IITs and industry leaders, 
                  coordinating teams of 30+ students and driving a 50% increase in innovation council engagement.
                </p>
              </div>
            </div>
          </div>

        </div>
      </motion.div>
    </section>
  );
}
