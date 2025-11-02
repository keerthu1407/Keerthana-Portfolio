import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './About.css';

const About = () => {
  const sectionRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const content = contentRef.current;
    const image = imageRef.current;
    const stats = statsRef.current;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Create timeline for about section
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: section,
        start: 'top 80%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse'
      }
    });

    // Animate content
    if (content && content.children) {
      tl.fromTo(content.children, 
        { 
          y: 50, 
          opacity: 0 
        },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.8, 
          stagger: 0.2, 
          ease: 'power2.out' 
        }
      );
    }

    // Animate image
    if (image) {
      gsap.fromTo(image, 
        { 
          scale: 0.8, 
          opacity: 0,
          rotation: 5
        },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: image,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Animate stats
    if (stats && stats.children) {
      gsap.fromTo(stats.children, 
        { 
          y: 30, 
          opacity: 0 
        },
        { 
          y: 0, 
          opacity: 1, 
          duration: 0.6, 
          stagger: 0.1, 
          ease: 'power2.out',
          scrollTrigger: {
            trigger: stats,
            start: 'top 80%',
            toggleActions: 'play none none reverse'
          }
        }
      );
    }

    // Counter animation for stats
    if (stats && stats.children) {
      Array.from(stats.children).forEach((stat, index) => {
        const number = stat.querySelector('.stat-number');
        if (number) {
          // Store the target value before modifying the element
          const target = parseInt(number.textContent);
          
          // Only proceed if we have a valid number
          if (!isNaN(target) && target > 0) {
            // Set initial display to 0
            number.textContent = '0';
            
            // Animate using a simple counter
            let currentValue = 0;
            const increment = target / 60; // 60 frames for 2 seconds
            
            gsap.to({}, {
              duration: 2,
              ease: 'power2.out',
              onUpdate: function() {
                currentValue += increment;
                if (currentValue >= target) {
                  currentValue = target;
                }
                number.textContent = Math.round(currentValue);
              },
              scrollTrigger: {
                trigger: stat,
                start: 'top 80%',
                toggleActions: 'play none none reverse'
              }
            });
          }
        }
      });
    }

  }, []);

  return (
    <section id="about" className="about section" ref={sectionRef}>
      <div className="container">
        <div className="about-content">
          <div className="about-text" ref={contentRef}>
            <div className="section-header">
              <span className="section-badge">About Me</span>
              <h2 className="section-title">
                Passionate Developer & <span className="gradient-text">Creative Problem Solver</span>
              </h2>
            </div>
            
            <div className="about-description">
              <p>
                I'm a dedicated full-stack developer with a passion for creating innovative digital solutions. 
                With expertise in modern web technologies and a keen eye for design, I transform complex 
                ideas into user-friendly applications that make a real impact.
              </p>
              
              <p>
                My journey in technology began with curiosity and has evolved into a career focused on 
                building scalable, efficient, and beautiful applications. I believe in continuous learning 
                and staying updated with the latest trends in web development.
              </p>
            </div>

            <div className="about-highlights">
              <div className="highlight-item">
                <div className="highlight-icon">🚀</div>
                <div className="highlight-content">
                  <h4>Fast & Efficient</h4>
                  <p>Optimized code for better performance</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">🎯</div>
                <div className="highlight-content">
                  <h4>User-Focused</h4>
                  <p>Design with the end user in mind</p>
                </div>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">🔧</div>
                <div className="highlight-content">
                  <h4>Problem Solver</h4>
                  <p>Creative solutions to complex challenges</p>
                </div>
              </div>
            </div>
          </div>

          <div className="about-visual" ref={imageRef}>
            <div className="profile-card">
              <div className="profile-image">
                <div className="image-placeholder">
                  <span className="initials">K</span>
                </div>
                <div className="status-indicator"></div>
              </div>
              <div className="profile-info">
                <h3>Keerthana</h3>
                <p>Full Stack Developer</p>
                <div className="profile-links">
                  <a href="https://github.com/keerthu1407" target="_blank" rel="noopener noreferrer">
                    <span className="link-icon">📱</span>
                    GitHub
                  </a>
                  <a href="https://www.linkedin.com/in/keerthana-k-7b28432a4/" target="_blank" rel="noopener noreferrer">
                    <span className="link-icon">💼</span>
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="about-stats" ref={statsRef}>
          <div className="stat-item">
            <div className="stat-number">4</div>
            <div className="stat-label">Projects Completed</div>
          </div>
          
          <div className="stat-item">
            <div className="stat-number">1</div>
            <div className="stat-label">Intern Completed</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
