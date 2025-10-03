import React from "react";
import { Container } from "react-bootstrap";
import "./Portfolio.css";

const Portfolio = () => {
  const projects = [
    {
      title: "Dame Essentials",
      student: "Mariam Dalia",
      type: "CASE STUDY",
      color: "#2C3E50",
    },
    {
      title: "MyCaptain Project",
      student: "Bhumi Kashyap",
      type: "CASE STUDY",
      color: "#9B7EBD",
    },
    {
      title: "SEO - Flinkit",
      student: "Sakshi Kumar",
      type: "GOOGLE SEO",
      color: "#FF7A59",
    },
    {
      title: "Marketing Strategy",
      student: "John Doe",
      type: "CASE STUDY",
      color: "#FFD93D",
    },
  ];

  return (
    <section className="portfolio-section">
      <Container>
        <h2 className="text-center mb-3 fw-bold">Portfolio of Our Learners</h2>
        <p className="text-center text-muted mb-5">
          Our mentees work on industry relevant portfolio projects that gets
          them hired
        </p>

        <div className="portfolio-carousel">
          {projects.map((project, index) => (
            <div
              className="portfolio-card"
              key={index}
              style={{ backgroundColor: project.color }}
            >
              <div className="portfolio-badge">{project.type}</div>
              <div className="portfolio-content">
                <h3 className="portfolio-title">{project.title}</h3>
                <p className="portfolio-student">{project.student}</p>
              </div>
              <div className="portfolio-corner-fold"></div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Portfolio;
