import React from 'react';
import '../styles/About.css';

const About = () => {
  return (
    <section id="about" className="py-5">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">
            <span>About</span> <span>Me</span>
          </h2>
        </div>
        <div className="row justify-content-center">
          <div className="col-lg-10">
            <div className="about-content text-center">
              <p className="lead mb-4">
                Hello! I'm a passionate developer who loves building apps and websites that solve real-world problems.
              </p>
              <p className="mb-4">
                I'm experienced in frontend and backend technologies including Angular, React, Node.js, Kotlin for Android, and Oracle SQL. My projects range from face recognition apps to virtual herbal gardens, and I'm always exploring new technologies like AI and ML to level up my skills.
              </p>
              <p className="mb-4 highlight-text">
                I'm also preparing for the GATE exam in Computer Science. When I'm not coding, I enjoy reading, participating in elocution contests, and exploring innovations in education technology.
              </p>
              <div className="mt-4 text-center">
                <a 
                  href="https://drive.google.com/file/d/1FyVeyeSpJWyJbBmBjsAjG5GcDzlhgf32/view?usp=sharing" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-primary btn-lg me-3"
                >
                  <i className="fas fa-eye me-2"></i>View Resume
                </a>
                <a 
                  href="https://drive.google.com/uc?export=download&id=1BQxLQUdoE9dEiB-AaMdL1qrHKiVKfbQs" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="btn btn-outline-primary btn-lg"
                >
                  <i className="fas fa-download me-2"></i>Download Resume
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
