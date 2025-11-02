import React, { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Projects.css';

const Projects = () => {
  const sectionRef = useRef(null);
  const projectsRef = useRef(null);
  const [activeFilter, setActiveFilter] = useState('all');

  const projects = [
    {
      id: 1,
      title: 'E-Commerce Platform',
      description: 'A full-stack e-commerce solution with React frontend, Node.js backend, and MongoDB database. Features include user authentication, payment processing, and admin dashboard.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'Node.js', 'MongoDB', 'Stripe', 'JWT'],
      category: 'web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/ecommerce',
      featured: true
    },
    {
      id: 2,
      title: 'Task Management App',
      description: 'A collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.',
      image: '/api/placeholder/400/300',
      technologies: ['Vue.js', 'Express.js', 'Socket.io', 'PostgreSQL'],
      category: 'web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/taskmanager',
      featured: true
    },
    {
      id: 3,
      title: 'Weather Dashboard',
      description: 'A responsive weather application with location-based forecasts, interactive maps, and detailed weather analytics.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'TypeScript', 'Chart.js', 'OpenWeather API'],
      category: 'web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/weather',
      featured: false
    },
    {
      id: 4,
      title: 'Mobile Banking App',
      description: 'A secure mobile banking application with biometric authentication, transaction history, and money transfer capabilities.',
      image: '/api/placeholder/400/300',
      technologies: ['React Native', 'Node.js', 'PostgreSQL', 'AWS'],
      category: 'mobile',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/banking',
      featured: true
    },
    {
      id: 5,
      title: 'AI Chat Assistant',
      description: 'An intelligent chat assistant powered by machine learning, capable of natural language processing and context-aware responses.',
      image: '/api/placeholder/400/300',
      technologies: ['Python', 'TensorFlow', 'Flask', 'OpenAI API'],
      category: 'ai',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/chatbot',
      featured: false
    },
    {
      id: 6,
      title: 'Portfolio Website',
      description: 'A modern, responsive portfolio website with smooth animations, dark theme, and optimized performance.',
      image: '/api/placeholder/400/300',
      technologies: ['React', 'GSAP', 'Styled Components', 'Vercel'],
      category: 'web',
      liveUrl: 'https://example.com',
      githubUrl: 'https://github.com/keerthu1407/portfolio',
      featured: false
    }
  ];

  const categories = [
    { id: 'all', name: 'All Projects' },
    { id: 'web', name: 'Web Development' },
    { id: 'mobile', name: 'Mobile Apps' },
    { id: 'ai', name: 'AI/ML' }
  ];

  const filteredProjects = activeFilter === 'all' 
    ? projects 
    : projects.filter(project => project.category === activeFilter);

  useEffect(() => {
    const section = sectionRef.current;
    const projects = projectsRef.current;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Animate projects section
    gsap.fromTo(projects.children, 
      { 
        y: 50, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.1, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

  }, []);

  useEffect(() => {
    // Re-animate when filter changes
    const projectCards = projectsRef.current?.children;
    if (projectCards) {
      gsap.fromTo(projectCards, 
        { 
          scale: 0.8, 
          opacity: 0 
        },
        { 
          scale: 1, 
          opacity: 1, 
          duration: 0.5, 
          stagger: 0.1, 
          ease: 'power2.out' 
        }
      );
    }
  }, [activeFilter]);

  return (
    <section id="projects" className="projects section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Portfolio</span>
          <h2 className="section-title">
            Featured <span className="gradient-text">Projects</span>
          </h2>
          <p className="section-description">
            A showcase of my recent work and personal projects that demonstrate my skills and creativity.
          </p>
        </div>

        <div className="project-filters">
          {categories.map(category => (
            <button
              key={category.id}
              className={`filter-btn ${activeFilter === category.id ? 'active' : ''}`}
              onClick={() => setActiveFilter(category.id)}
            >
              {category.name}
            </button>
          ))}
        </div>

        <div className="projects-grid" ref={projectsRef}>
          {filteredProjects.map(project => (
            <div key={project.id} className={`project-card ${project.featured ? 'featured' : ''}`}>
              <div className="project-image">
                <div className="image-placeholder">
                  <span className="placeholder-icon">💻</span>
                </div>
                <div className="project-overlay">
                  <div className="project-links">
                    <a 
                      href={project.liveUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <span className="link-icon">🌐</span>
                      Live Demo
                    </a>
                    <a 
                      href={project.githubUrl} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="project-link"
                    >
                      <span className="link-icon">📱</span>
                      GitHub
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  {project.featured && (
                    <span className="featured-badge">Featured</span>
                  )}
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-technologies">
                  {project.technologies.map((tech, index) => (
                    <span key={index} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="projects-cta">
          <h3>Interested in working together?</h3>
          <p>Let's discuss your next project and bring your ideas to life.</p>
          <a href="#contact" className="btn-primary">Start a Project</a>
        </div>
      </div>
    </section>
  );
};

export default Projects;
