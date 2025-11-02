import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import './Footer.css';

const Footer = () => {
  const footerRef = useRef(null);

  useEffect(() => {
    const footer = footerRef.current;

    // Register ScrollTrigger
    gsap.registerPlugin(ScrollTrigger);

    // Animate footer
    gsap.fromTo(footer.children, 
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
          trigger: footer,
          start: 'top 90%',
          toggleActions: 'play none none reverse'
        }
      }
    );

  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="footer" ref={footerRef}>
      <div className="container">
        <div className="footer-content">
          <div className="footer-main">
            <div className="footer-brand">
              <div className="logo">
                <span className="logo-icon">K</span>
                <span className="logo-text">Keerthana</span>
              </div>
              <p className="footer-description">
                Full-stack developer passionate about creating beautiful, functional, 
                and user-centered digital experiences.
              </p>
              <div className="social-links">
                <a href="https://github.com/keerthu1407" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">📱</span>
                </a>
                <a href="https://www.linkedin.com/in/keerthana-k-7b28432a4/" target="_blank" rel="noopener noreferrer">
                  <span className="social-icon">💼</span>
                </a>
                <a href="mailto:keerthu18072004@gmail.com">
                  <span className="social-icon">📧</span>
                </a>
              </div>
            </div>

            <div className="footer-links">
              <div className="link-group">
                <h4>Navigation</h4>
                <ul>
                  <li><a href="#home">Home</a></li>
                  <li><a href="#about">About</a></li>
                  <li><a href="#skills">Skills</a></li>
                  <li><a href="#contact">Contact</a></li>
                </ul>
              </div>

              <div className="link-group">
                <h4>Services</h4>
                <ul>
                  <li><a href="#skills">Web Development</a></li>
                  <li><a href="#skills">Mobile Apps</a></li>
                  <li><a href="#skills">UI/UX Design</a></li>
                  <li><a href="#contact">Consulting</a></li>
                </ul>
              </div>

              <div className="link-group">
                <h4>Contact Info</h4>
                <ul>
                  <li>
                    <span className="contact-icon">📧</span>
                    <a href="mailto:keerthu18072004@gmail.com">keerthu18072004@gmail.com</a>
                  </li>
                  <li>
                    <span className="contact-icon">📍</span>
                    <span>Salem, Tamil Nadu</span>
                  </li>
                  <li>
                    <span className="contact-icon">📱</span>
                    <a href="tel:+918015538545">+91 8015538545</a>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <div className="footer-copyright">
              <p>&copy; 2024 Keerthana. All rights reserved.</p>
            </div>
            
            <div className="footer-actions">
              <button className="back-to-top" onClick={scrollToTop}>
                <span className="arrow-icon">↑</span>
                Back to top
              </button>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
