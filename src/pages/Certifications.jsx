import React from 'react';
import '../styles/Certifications.css';

const Certifications = () => {
  const certificates = [
     {
      id: 1,
      title: 'Artificial Intelligence Fundamentals',
      issuer: 'IBM',
      image: 'ibm1.png',
      link: 'https://drive.google.com/file/d/11xgEEnP8ERueyezRSQrpQ7j8-xw4rW57/view?usp=drive_link'
    },
    
    {
      id: 2,
      title: 'MERN Fullstack with AI',
      issuer: 'DataValley',
      image: 'Datavalley_intern.jpg',
      link: 'https://drive.google.com/file/d/1d_CM5SK_3KZ1AnCE27veu_RGjM0all7_/view?usp=drive_link'
    },
    {
      id: 3,
      title: 'SQL Intermediate',
      issuer: 'HackerRank',
      image: 'https://res.cloudinary.com/dm94ctges/image/upload/v1747466975/sql_intermediate_abqc5e.png',
      link: 'https://www.hackerrank.com/certificates/713a3ee0161f'
    },
    {
      id: 4,
      title: 'SQL Advanced',
      issuer: 'HackerRank',
      image: 'https://res.cloudinary.com/dm94ctges/image/upload/v1747466974/sql_advanced_u3jxcp.png',
      link: 'https://www.hackerrank.com/certificates/1f9a2b3b0c4a'
    },
    {
      id: 5,
      title: 'Mastering Git',
      issuer: 'Infosys Springboard',
      image: 'masteringit.png',
      link: 'https://drive.google.com/file/d/1S2eOs2zDhhxiD0aNSHynxi9KQwdKu1lQ/view?usp=sharing'
    },
    {
      id: 6,
      title: 'Web Development Fundamentals',
      issuer: 'IBM',
      image: 'ibm2.png',
      link: 'https://www.credly.com/badges/1ec1950c-9bf7-47a1-a474-65613d16a705?utm_source=chatgpt.com'
    }
  ];

  return (
    <section id="certifications" className="py-5">
      <div className="container">
        <div className="section-title-wrapper">
          <h2 className="section-title">
            <span>My</span> <span>Certificates</span>
          </h2>
        </div>
        <div className="certificates-grid">
          {certificates.map((certificate, index) => (
            <div key={certificate.id} className="certificate-card">
              <div className="certificate-image">
                <img src={certificate.image} alt={certificate.title} />
                <div className="certificate-overlay">
                  <h4>{certificate.title}</h4>
                  <p>{certificate.issuer}</p>
                  <a 
                    href={certificate.link} 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="view-certificate"
                  >
                    View Certificate
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Certifications;
