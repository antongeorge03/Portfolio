import { motion } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Box, Sphere, Icosahedron, Octahedron, Tetrahedron, Cylinder } from '@react-three/drei';
import { useRef, useState } from 'react';
import * as THREE from 'three';
import './About.css';

function SpinningShape({ Component, color = "#00f0ff", args = [1] }: { Component: any, color?: string, args?: any[] }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const [hovered, setHover] = useState(false);
  const [clicked, setClick] = useState(false);
  
  useFrame((_, delta) => {
    if (meshRef.current) {
      // Base spin
      meshRef.current.rotation.x += delta * (hovered ? 2.5 : 0.5);
      meshRef.current.rotation.y += delta * (hovered ? 3.0 : 0.8);
      
      // Target scale based on interaction
      const targetScale = clicked ? 1.5 : (hovered ? 1.4 : 1.2);
      // Smooth interpolation to target scale
      meshRef.current.scale.lerp(new THREE.Vector3(targetScale, targetScale, targetScale), 0.1);
    }
  });

  return (
    <Float speed={2} rotationIntensity={1} floatIntensity={1}>
      <Component 
        ref={meshRef} 
        args={args} 
        scale={1.2}
        onPointerOver={() => setHover(true)}
        onPointerOut={() => { setHover(false); setClick(false); }}
        onPointerDown={() => setClick(!clicked)}
      >
        <meshPhysicalMaterial 
          color={color} 
          metalness={0.7} 
          roughness={0.1} 
          transparent 
          opacity={0.9} 
          wireframe={hovered}
        />
      </Component>
      <ambientLight intensity={0.5} />
      <directionalLight position={[5, 10, 5]} intensity={1.5} color="#fff" />
    </Float>
  );
}

const skills = [
  {
    category: 'Languages',
    Shape: (props: any) => <SpinningShape Component={Icosahedron} args={[1, 0]} color="#00f0ff" {...props} />,
    items: ['Python', 'JavaScript', 'TypeScript', 'Java', 'C++', 'C', 'HTML5', 'CSS3', 'SQL'],
  },
  {
    category: 'Frameworks & Libraries',
    Shape: (props: any) => <SpinningShape Component={Octahedron} args={[1, 0]} color="#8a2be2" {...props} />,
    items: ['React.js', 'Node.js', 'Express.js', 'Angular', 'React Native', 'Flutter', 'Next.js', '.NET', 'Spring Boot', 'Bootstrap'],
  },
  {
    category: 'System Design & Architecture',
    Shape: (props: any) => <SpinningShape Component={Box} args={[1.2, 1.2, 1.2]} color="#00f0ff" {...props} />,
    items: ['Microservices', 'REST APIs', 'GraphQL', 'Distributed Systems', 'CI/CD Pipelines'],
  },
  {
    category: 'Cloud & DevOps',
    Shape: (props: any) => <SpinningShape Component={Sphere} args={[1, 32, 32]} color="#8a2be2" {...props} />,
    items: ['AWS (EC2, S3, Lambda)', 'Azure', 'Docker', 'Kubernetes', 'GitHub Actions', 'Linux', 'Git', 'Agile/Scrum'],
  },
  {
    category: 'ML & Data Science',
    Shape: (props: any) => <SpinningShape Component={Tetrahedron} args={[1.2, 0]} color="#00f0ff" {...props} />,
    items: ['TensorFlow', 'PyTorch', 'Scikit-learn', 'Keras', 'Pandas', 'NumPy', 'Matplotlib', 'CNN', 'NLP', 'Data Pipelines'],
  },
  {
    category: 'Databases',
    Shape: (props: any) => <SpinningShape Component={Cylinder} args={[1, 1, 1.5, 32]} color="#8a2be2" {...props} />,
    items: ['PostgreSQL', 'MongoDB', 'MySQL', 'SQLite', 'Firebase', 'Redis', 'GraphQL', 'Optimization'],
  },
];

export default function About() {
  return (
    <section id="about" className="section container">
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="section-title">About <span className="gradient-text">Me</span></h2>
        
        <div className="about-grid">
          <div className="about-text glass-panel">
            <h3>Summary</h3>
            <p>
              I am a Full-Stack Software Engineer and M.S. Computer Science student at USC with experience in scalable distributed systems, RESTful APIs, microservices, and machine learning pipelines.
            </p>
            <p>
              As a published researcher, I have a track record of delivering quantifiable impact across backend infrastructure, cloud platforms (AWS, Azure), and AI-driven applications. I have a strong foundation in data structures, algorithms, and system design, paired with a passion for building high-availability software at scale.
            </p>
          </div>

          <div className="skills-container">
            {skills.map((skillGroup, index) => (
              <motion.div 
                key={skillGroup.category} 
                className="skill-card glass-panel"
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
              >
                <div className="skill-header">
                  <div className="skill-3d-icon" style={{ cursor: 'pointer' }}>
                    <Canvas camera={{ position: [0, 0, 4] }} style={{ width: '60px', height: '60px' }}>
                      <skillGroup.Shape />
                    </Canvas>
                  </div>
                  <h4>{skillGroup.category}</h4>
                </div>
                <div className="skill-tags">
                  {skillGroup.items.map((item) => (
                    <span key={item} className="skill-tag">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </section>
  );
}
