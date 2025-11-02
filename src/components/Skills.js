import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Skills.css';

const Skills = () => {
  const sectionRef = useRef(null);
  const skillsRef = useRef(null);
  const progressRef = useRef(null);

  const skills = [
    {
      category: 'Frontend Development',
      icon: '🎨',
      skills: [
        { name: 'React.js', level: 95 },
        { name: 'JavaScript', level: 90 },
        { name: 'TypeScript', level: 85 },
        { name: 'HTML5/CSS3', level: 95 },
        { name: 'Next.js', level: 80 },
        { name: 'Vue.js', level: 75 }
      ]
    },
    {
      category: 'Backend Development',
      icon: '⚙️',
      skills: [
        { name: 'Node.js', level: 90 },
        { name: 'Python', level: 85 },
        { name: 'Express.js', level: 88 },
        { name: 'MongoDB', level: 82 },
        { name: 'PostgreSQL', level: 80 },
        { name: 'REST APIs', level: 92 }
      ]
    },
    {
      category: 'Tools & Technologies',
      icon: '🛠️',
      skills: [
        { name: 'Git/GitHub', level: 90 },
        { name: 'Docker', level: 75 },
        { name: 'AWS', level: 70 },
        { name: 'Figma', level: 85 },
        { name: 'Webpack', level: 80 },
        { name: 'Jest', level: 78 }
      ]
    }
  ];

  useEffect(() => {
    const section = sectionRef.current;
    const skills = skillsRef.current;
    const progressBars = progressRef.current;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Animate skills section
    gsap.fromTo(skills.children, 
      { 
        y: 50, 
        opacity: 0 
      },
      { 
        y: 0, 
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

    // Animate progress bars
    if (progressBars) {
      const bars = progressBars.querySelectorAll('.progress-bar');
      
      bars.forEach((bar, index) => {
        const level = bar.dataset.level;
        
        gsap.fromTo(bar, 
          { width: '0%' },
          {
            width: `${level}%`,
            duration: 1.5,
            ease: 'power2.out',
            delay: index * 0.1,
            scrollTrigger: {
              trigger: bar,
              start: 'top 90%',
              toggleActions: 'play none none reverse'
            }
          }
        );
      });
    }

  }, []);

  return (
    <section id="skills" className="skills section" ref={sectionRef}>
      <div className="container">
        <div className="section-header">
          <span className="section-badge">Skills & Expertise</span>
          <h2 className="section-title">
            Technologies I <span className="gradient-text">Work With</span>
          </h2>
          <p className="section-description">
            A comprehensive overview of my technical skills and the tools I use to bring ideas to life.
          </p>
        </div>

        <div className="skills-grid" ref={skillsRef}>
          {skills.map((category, categoryIndex) => (
            <div key={categoryIndex} className="skill-category">
              <div className="category-header">
                <div className="category-icon">{category.icon}</div>
                <h3 className="category-title">{category.category}</h3>
              </div>
              
              <div className="skills-list" ref={progressRef}>
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-info">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-level">{skill.level}%</span>
                    </div>
                    <div className="progress-container">
                      <div 
                        className="progress-bar" 
                        data-level={skill.level}
                        style={{ '--level': `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="skills-summary">
          <div className="summary-card">
            <div className="summary-icon">💡</div>
            <h4>Continuous Learning</h4>
            <p>Always exploring new technologies and staying updated with industry trends</p>
          </div>
          
          <div className="summary-card">
            <div className="summary-icon">🚀</div>
            <h4>Performance Focused</h4>
            <p>Building fast, efficient, and scalable applications that deliver great user experiences</p>
          </div>
          
          <div className="summary-card">
            <div className="summary-icon">🎯</div>
            <h4>Problem Solving</h4>
            <p>Approaching challenges with creativity and finding innovative solutions</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Skills;
