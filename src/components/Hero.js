import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import './Hero.css';

const Hero = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const buttonsRef = useRef(null);
  const particlesRef = useRef(null);

  useEffect(() => {
    const hero = heroRef.current;
    const title = titleRef.current;
    const subtitle = subtitleRef.current;
    const buttons = buttonsRef.current;
    const particles = particlesRef.current;

    // Create timeline for hero animations
    const tl = gsap.timeline();

    // Animate particles
    gsap.fromTo(particles.children, 
      { 
        scale: 0,
        opacity: 0,
        rotation: 0
      },
      {
        scale: 1,
        opacity: 0.6,
        rotation: 360,
        duration: 2,
        stagger: 0.1,
        ease: 'power2.out'
      }
    );

    // Animate hero content
    tl.fromTo(title.children, 
      { 
        y: 100, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1.2, 
        stagger: 0.2, 
        ease: 'power3.out' 
      }
    )
    .fromTo(subtitle, 
      { 
        y: 50, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 1, 
        ease: 'power2.out' 
      }, 
      '-=0.5'
    )
    .fromTo(buttons, 
      { 
        y: 30, 
        opacity: 0 
      },
      { 
        y: 0, 
        opacity: 1, 
        duration: 0.8, 
        ease: 'power2.out' 
      }, 
      '-=0.3'
    );

    // Floating animation for particles
    gsap.to(particles.children, {
      y: 'random(-20, 20)',
      x: 'random(-10, 10)',
      rotation: 'random(-180, 180)',
      duration: 'random(3, 6)',
      repeat: -1,
      yoyo: true,
      ease: 'power1.inOut',
      stagger: 0.2
    });

    // Parallax effect on scroll
    gsap.to(particles, {
      y: -100,
      ease: 'none',
      scrollTrigger: {
        trigger: hero,
        start: 'top top',
        end: 'bottom top',
        scrub: 1
      }
    });

  }, []);

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="hero" ref={heroRef}>
      <div className="hero-particles" ref={particlesRef}>
        {[...Array(20)].map((_, i) => (
          <div key={i} className="particle" style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            animationDelay: `${Math.random() * 2}s`
          }}></div>
        ))}
      </div>
      
      <div className="hero-content">
        <div className="container">
          <div className="hero-text">
            <div className="hero-badge">
              <span className="badge-icon">+</span>
              <span>Available for work</span>
            </div>
            
            <h1 ref={titleRef} className="hero-title">
              <span className="title-line">Transform Ideas Into</span>
              <span className="title-line gradient-text">Digital Solutions</span>
            </h1>
            
            <p ref={subtitleRef} className="hero-subtitle">
              Full-stack developer passionate about creating beautiful, functional, and user-centered digital experiences that make a difference.
            </p>
            
            <div ref={buttonsRef} className="hero-buttons">
              <button 
                className="btn-primary"
                onClick={() => scrollToSection('skills')}
              >
                View My Skills
              </button>
              <button 
                className="btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Let's Connect
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-visual">
        <div className="floating-card card-1">
          <div className="card-icon">💻</div>
          <span>Frontend</span>
        </div>
        <div className="floating-card card-2">
          <div className="card-icon">⚙️</div>
          <span>Backend</span>
        </div>
        <div className="floating-card card-3">
          <div className="card-icon">🎨</div>
          <span>Design</span>
        </div>
        <div className="floating-card card-4">
          <div className="card-icon">📱</div>
          <span>Mobile</span>
        </div>
      </div>

      <div className="scroll-indicator">
        <div className="scroll-line"></div>
        <span>Scroll to explore</span>
      </div>
    </section>
  );
};

export default Hero;
