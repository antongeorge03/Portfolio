import { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ExternalLink, Terminal, FolderGit2 } from 'lucide-react';
import './Projects.css';

const projects = [
  {
    title: 'DistributeQ',
    category: 'Distributed Task Queue System',
    date: 'June 2025',
    description: 'Built a distributed task queue processing 10,000+ async jobs/hour with fault-tolerant worker nodes. Containerized via Docker with GitHub Actions CI/CD pipeline, cutting deployment time by 65% and achieving 99.9% uptime. Exposed RESTful APIs with JWT auth and rate limiting; optimized schema and indexing strategies, reducing query latency by 40%.',
    tech: ['Python', 'Redis', 'Docker', 'REST APIs', 'PostgreSQL', 'CI/CD'],
    links: { github: '#', external: '#' },
  },
  {
    title: 'Brain Tumor Detection System',
    category: 'Deep Learning Pipeline',
    date: 'June 2024 – Mar 2025',
    description: 'Engineered ensemble deep learning pipeline (Sequential + ResNet50 + VGG16) classifying 4 brain tumor types across 3,000+ MRI scans with 95% accuracy; data augmentation reduced overfitting by 30%.',
    tech: ['Python', 'TensorFlow', 'PyTorch', 'CNN', 'ResNet50', 'VGG16'],
    links: { github: '#', external: '#' },
  },
  {
    title: 'Hackify – Hackathon Platform',
    category: 'Cross-platform Mobile App',
    date: 'Aug 2023 – Dec 2023',
    description: 'Shipped cross-platform app (iOS + Android) for 200+ users with real-time leaderboards and judge dashboards via Firebase; REST API layer handled 50+ concurrent users at sub-200ms response time.',
    tech: ['Flutter', 'Dart', 'Firebase', 'Node.js', 'REST APIs'],
    links: { github: '#', external: '#' },
  },
  {
    title: 'Khayaal – Adaptive Mental Health App',
    category: 'Full-stack Mobile App',
    date: 'Jan 2023 – Apr 2023',
    description: 'Developed full-stack mobile app with a rule-based adaptation engine personalizing UI and content based on real-time mood signals; RESTful backend achieved 40% reduction in session drop-off rate.',
    tech: ['Flutter', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs'],
    links: { github: '#', external: '#' },
  },
];

function TiltCard({ project, index }: { project: any, index: number }) {
  const ref = useRef<HTMLDivElement>(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"]);
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="project-card-wrapper"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      style={{
        transformStyle: "preserve-3d",
        rotateX,
        rotateY,
      }}
    >
      <div className="project-card glass-panel" style={{ transform: "translateZ(30px)" }}>
        <motion.div 
          className="glare" 
          style={{ 
            background: `radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.2) 0%, transparent 60%)` 
          }} 
        />
        
        <div className="project-header" style={{ transform: "translateZ(40px)" }}>
          <FolderGit2 size={40} className="project-icon" />
          <div className="project-links">
            {project.links.github && <a href={project.links.github}><Terminal size={20} /></a>}
            {project.links.external && <a href={project.links.external}><ExternalLink size={20} /></a>}
          </div>
        </div>
        
        <div className="project-content" style={{ transform: "translateZ(20px)" }}>
          <span className="project-date">{project.date}</span>
          <h3 className="project-title">{project.title}</h3>
          <h4 className="project-category">{project.category}</h4>
          <p className="project-description">{project.description}</p>
        </div>

        <div className="project-tech" style={{ transform: "translateZ(30px)" }}>
          {project.tech.map((tech: string) => (
            <span key={tech} className="tech-tag">{tech}</span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">Featured <span className="gradient-text">Projects</span></h2>

        <div className="projects-grid">
          {projects.map((project, index) => (
            <TiltCard key={index} project={project} index={index} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
