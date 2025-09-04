import React, { useEffect, useRef, useState } from 'react';
import '../styles/Home.css';

const Home = () => {
  const typingTextRef = useRef(null);
  const [currentText, setCurrentText] = useState('');

  useEffect(() => {
    const texts = ["Web Developer", "Full Stack Developer"];
    let textIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
      const currentTextToType = texts[textIndex];
      
      if (isDeleting) {
        // Deleting text
        const newText = currentTextToType.substring(0, charIndex - 1);
        setCurrentText(newText);
        charIndex--;
      } else {
        // Typing text
        const newText = currentTextToType.substring(0, charIndex + 1);
        setCurrentText(newText);
        charIndex++;
      }

      // Speed control
      let typeSpeed = isDeleting ? 50 : 100;

      // Check if word is complete
      if (!isDeleting && charIndex === currentTextToType.length) {
        // Pause at end of word
        typeSpeed = 1500;
        isDeleting = true;
      } else if (isDeleting && charIndex === 0) {
        // Move to next word
        isDeleting = false;
        textIndex = (textIndex + 1) % texts.length;
        typeSpeed = 500;
      }

      setTimeout(type, typeSpeed);
    }

    type();
  }, []);

  return (
    <section id="home" className="min-vh-100 d-flex align-items-center">
      <div className="container">
        <div className="row align-items-center flex-column-reverse flex-lg-row">
          <div className="col-lg-6 home-content text-center text-lg-start mt-3 mt-lg-0">
            <h1>Hi, I am <span className="typed-text">Bhavana</span></h1>
            <h2 className="typing-wrapper">
              <span className="static-text">I'm a</span>
              <span className="typing-text">
                {currentText}
                <span className="typing-cursor">|</span>
              </span>
            </h2>
            <p className="lead">
              Translating Ideas into Interactive Web Realities FullStack Solutions that Work and Wow.
            </p>
            <div className="home-social-links">
              <a 
                href="https://github.com/22471a05d6" 
                target="_blank" 
                rel="noopener noreferrer"
                className="home-social-link github" 
                title="GitHub"
              >
                <i className="fab fa-github"></i>
              </a>
              <a 
                href="https://www.linkedin.com/in/bhavana-valluri-926293276/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="home-social-link linkedin" 
                title="LinkedIn"
              >
                <i className="fab fa-linkedin-in"></i>
              </a>
              <a 
                href="mailto:bhavanavalluri292@gmail.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="home-social-link email" 
                title="Email"
              >
                <i className="fas fa-envelope"></i>
              </a>
            </div>
            <div className="text-center text-lg-start mt-4">
              <a 
                href="#projects" 
                className="btn btn-primary btn-lg"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('projects').scrollIntoView({ behavior: 'smooth' });
                }}
              >
                <i className="fas fa-code me-2"></i>Explore My Work
              </a>
            </div>
          </div>
          <div className="col-lg-6 text-center mb-3 mb-lg-0">
            <div className="home-img">
              <img 
                src="BhavanaPhotoSuit.jpg" 
                alt="Bhavana" 
                className="img-fluid"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Home;
