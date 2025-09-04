import React from 'react';
import '../styles/Projects.css';

const Projects = () => {
  const projects = [
    {
      id: 1,
      title: 'Face Recognition App',
      description: 'This Android app uses face recognition technology for secure identification and authentication. It captures faces, stores them securely in the cloud, and matches them instantly when needed. Built using Firebase MLKit, it ensures fast, reliable, and accurate results. Ideal for attendance systems, secure logins, and personal security.',
      image: 'https://tse4.mm.bing.net/th/id/OIP.k08PdMXFUo2wSzM7SvjmlQHaEj?pid=Api&P=0&h=180',
      techStack: ['Kotlin', 'Firebase MLKit', 'Android SDK', 'Cloud Storage'],
      githubLink: 'https://github.com/22471A05D6/FaceRecognisation-android-Kotlin',
      demoLink: null,
      status: null
    },
    {
      id: 2,
      title: 'RealTime InstaChat Application',
      description: 'The Realtime InstaChat Application is a web-based chat platform that allows users to send and receive messages instantly, similar to popular messaging apps. It is designed with a responsive interface and real-time communication features powered by WebSockets/Socket.IO.',
      image: 'https://tse4.mm.bing.net/th/id/OIP.IrP_umNXpdGRqSJTn-d8-wHaD4?pid=Api&P=0&h=180',
      techStack: ['React', 'Node.js', 'MongoDB', 'Express','Socket.IO','multer'],
      githubLink: 'https://github.com/22471A05D6/Real-Time-InstaChat-Application',
      demoLink: null,
      status: null
    },
    {
      id: 3,
      title: 'College Alumni Management System',
      description: 'Our Alumni Management System connects graduates through a unified web platform. It allows alumni to register, network, and engage with the institution. Admins can manage users easily with edit, delete, and search features. Perfect for maintaining strong alumni relationships and fostering collaborations.',
      image: 'https://tse4.mm.bing.net/th/id/OIP.fwJmk7wH3jeywVYX_Xat1AHaCu?pid=Api&P=0&h=180',
      techStack: ['React', 'Oracle SQL', 'Node.js', 'Express'],
      githubLink: 'https://github.com/22471A05D6/College-Alumni-Association',
      demoLink: null,
      status: null
    }
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">
            <span>My</span> <span>Projects</span>
          </h2>
        </div>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div key={project.id} className="col-md-6 col-lg-4">
              <div className="project-card h-100">
                <div className="project-image">
                  <img src={project.image} alt={project.title} className="img-fluid" />
                  <div className="project-overlay">
                    <div className="project-content">
                      <div className="tech-stack">
                        {project.techStack.map((tech, techIndex) => (
                          <span key={techIndex}>{tech}</span>
                        ))}
                      </div>
                      <div className="project-links">
                        {project.status ? (
                          <span className="btn-status">
                            <i className="fas fa-clock"></i>
                            {project.status}
                          </span>
                        ) : (
                          <>
                            {project.demoLink && (
                              <a href={project.demoLink} target="_blank" rel="noopener noreferrer" className="btn-demo">
                                <i className="fas fa-external-link-alt"></i>
                                Live Demo
                              </a>
                            )}
                            {project.githubLink && (
                              <a href={project.githubLink} target="_blank" rel="noopener noreferrer" className="btn-code">
                                <i className="fab fa-github"></i>
                                View Code
                              </a>
                            )}
                          </>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
                <div className="project-details p-3">
                  <h3 className="h5">{project.title}</h3>
                  <p className="small mb-0">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
