import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Experience.css';

const Experience = () => {
  const sectionRef = useRef(null);
  const timelineRef = useRef(null);

  const experiences = [
    {
      year: '2023 - Present',
      title: 'Senior Full Stack Developer',
      company: 'Tech Solutions Inc.',
      location: 'Remote',
      description: 'Leading development of scalable web applications using React, Node.js, and cloud technologies. Mentoring junior developers and implementing best practices.',
      technologies: ['React', 'Node.js', 'AWS', 'MongoDB', 'TypeScript'],
      type: 'work'
    },
    {
      year: '2022 - 2023',
      title: 'Full Stack Developer',
      company: 'Digital Innovations',
      location: 'San Francisco, CA',
      description: 'Developed and maintained multiple client projects, focusing on responsive design and performance optimization. Collaborated with cross-functional teams.',
      technologies: ['Vue.js', 'Express.js', 'PostgreSQL', 'Docker', 'Figma'],
      type: 'work'
    },
    {
      year: '2021 - 2022',
      title: 'Frontend Developer',
      company: 'WebCraft Studio',
      location: 'New York, NY',
      description: 'Specialized in creating interactive user interfaces and implementing modern design systems. Worked closely with UX/UI designers.',
      technologies: ['React', 'JavaScript', 'SASS', 'Webpack', 'Jest'],
      type: 'work'
    },
    {
      year: '2020 - 2021',
      title: 'Computer Science Degree',
      company: 'University of Technology',
      location: 'Graduated',
      description: 'Bachelor of Science in Computer Science with focus on software engineering and web development. Graduated with honors.',
      technologies: ['Java', 'Python', 'C++', 'Data Structures', 'Algorithms'],
      type: 'education'
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const timeline = timelineRef.current;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Animate timeline items
    gsap.fromTo(timeline.children, 
      { 
        x: -100, 
        opacity: 0 
      },
      { 
        x: 0, 
        opacity: 1, 
        duration: 0.8, 
        stagger: 0.2, 
        ease: 'power2.out',
        scrollTrigger: {
          trigger: section,
          start: 'top 80%',
          toggleActions: 'play none none reverse'
        }
      }
    );

    // Animate timeline line
    gsap.fromTo('.timeline-line', 
      { scaleY: 0 },
      {
        scaleY: 1,
        duration: 2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: timeline,
          start: 'top 80%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse'
        }
      }
    );

  }, []);

  return (
    <section id="experience" className="experience section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Experience</span>
          <h2 className="section-title">
            My Professional <span className="gradient-text">Journey</span>
          </h2>
          <p className="section-description">
            A timeline of my career progression and key achievements in the tech industry.
          </p>
        </div>

        <div className="timeline-container">
          <div className="timeline-line"></div>
          <div className="timeline" ref={timelineRef}>
            {experiences.map((exp, index) => (
              <div key={index} className={`timeline-item ${exp.type}`}>
                <div className="timeline-marker">
                  <div className="marker-dot"></div>
                </div>
                
                <div className="timeline-content">
                  <div className="timeline-year">{exp.year}</div>
                  <h3 className="timeline-title">{exp.title}</h3>
                  <div className="timeline-company">
                    <span className="company-name">{exp.company}</span>
                    <span className="company-location">{exp.location}</span>
                  </div>
                  <p className="timeline-description">{exp.description}</p>
                  
                  <div className="timeline-technologies">
                    {exp.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="tech-tag">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="experience-stats">
          <div className="stat-card">
            <div className="stat-number">3+</div>
            <div className="stat-label">Years Experience</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-number">50+</div>
            <div className="stat-label">Projects Delivered</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-number">15+</div>
            <div className="stat-label">Technologies Mastered</div>
          </div>
          
          <div className="stat-card">
            <div className="stat-number">100%</div>
            <div className="stat-label">Client Satisfaction</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;
