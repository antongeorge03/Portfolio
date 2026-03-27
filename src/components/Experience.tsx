import { motion } from 'framer-motion';
import { Briefcase } from 'lucide-react';
import './Experience.css';

const experiences = [
  {
    company: 'ACE Lab, Viterbi School of Engineering – USC',
    location: 'Los Angeles, CA',
    role: 'Research Assistant – Adaptive Computing & Cognitive Systems',
    date: 'Jan 2026 – Present',
    points: [
      'Architect adaptive, event-driven software systems using Python and TypeScript that dynamically adjust UI based on real-time cognitive load signals, reducing estimated user task error rate by 22%.',
      'Design ML classification pipelines (PyTorch, Scikit-learn) processing user interaction logs at scale; contribute to A/B studies validating adaptive interface improvements across 100+ participant sessions.',
    ],
  },
  {
    company: 'Nuclear Power Corporation of India Limited',
    location: 'Tarapur, India',
    role: 'Software Engineering and IT Intern',
    date: 'June 2023 – July 2023',
    points: [
      'Engineered a secure full-stack authentication portal (HTML, CSS, PHP, XAMPP) with session-based access control, improving authentication efficiency by 15% for 500+ daily users.',
      'Audited end-to-end security protocols across internal IT networking infrastructure, identifying and remediating 3 high-severity vulnerabilities protecting critical nuclear systems.',
    ],
  },
  {
    company: 'Indian Institute of Management Bangalore',
    location: 'Bangalore, India',
    role: 'Software & Marketing Intern',
    date: 'June 2022 – July 2022',
    points: [
      'Revamped the VISTA 2022 event platform with responsive front-end improvements and SEO optimizations, increasing student engagement and participation by 10%; ranked Gold Level (top 25%) among all interns.',
    ],
  },
];

export default function Experience() {
  return (
    <section id="experience" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Professional <span className="gradient-text">Experience</span></h2>

        <div className="timeline">
          {experiences.map((exp, index) => (
            <motion.div 
              key={index} 
              className="timeline-item"
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
            >
              <div className="timeline-dot">
                <Briefcase size={20} />
              </div>
              <div className="timeline-content glass-panel">
                <div className="timeline-header">
                  <div>
                    <h3 className="role">{exp.role}</h3>
                    <h4 className="company">{exp.company} — <span className="location">{exp.location}</span></h4>
                  </div>
                  <span className="date">{exp.date}</span>
                </div>
                <ul className="timeline-points">
                  {exp.points.map((point, i) => (
                    <li key={i}>{point}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
