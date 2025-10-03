import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Collaboration.css";

const Collaboration = () => {
  const companies = [
    {
      name: "Rapido",
      logo: "https://webcdn.imarticus.org/mycaptain/image.webp",
    },
    {
      name: "MFine",
      logo: "https://webcdn.imarticus.org/mycaptain/logo5.webp",
    },
    {
      name: "Zomato",
      logo: "https://webcdn.imarticus.org/mycaptain/logo6.webp",
    },
    {
      name: "Deloitte",
      logo: "https://webcdn.imarticus.org/mycaptain/deloitte2.webp",
    },
  ];

  return (
    <section className="collaboration-section">
      <Container>
        <h3 className="collaboration-title">
          The Program has been created in collaboration with Managers from
        </h3>
        <div className="company-logos-container">
          {companies.map((company, index) => (
            <div key={index} className="company-logo-wrapper">
              <img
                src={company.logo}
                alt={company.name}
                className="company-logo"
              />
            </div>
          ))}
        </div>
        <div className="collaboration-stats">
          <div className="stat-item">
            <span className="assured-text">Assured Interviews</span>
            <span className="stat-number">1000+</span>
            <span className="stat-label">Hiring partners</span>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Collaboration;
