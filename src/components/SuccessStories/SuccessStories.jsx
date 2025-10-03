import React from "react";
import { Container } from "react-bootstrap";
import "./SuccessStories.css";

const SuccessStories = () => {
  const stories = [
    {
      name: "Michelle Fernandes",
      company: "Zomato",
      companyLogo: "zomato",
      fromRole: "Social Media Manager",
      toRole: "Social Media Consultant",
      date: "November 2022",
      image: "https://via.placeholder.com/200x200?text=Michelle",
    },
    {
      name: "Mahima M",
      company: "Deloitte",
      companyLogo: "deloitte",
      fromRole: "Sales Executive",
      toRole: "Campaign Analyst",
      date: "March 2022",
      image: "https://via.placeholder.com/200x200?text=Mahima",
    },
    {
      name: "Roshni Singh",
      company: "Airbnb",
      companyLogo: "airbnb",
      fromRole: "Talent Acquisition Recruiter",
      toRole: "Social Media Associate",
      date: "February 2024",
      image: "https://via.placeholder.com/200x200?text=Roshni",
    },
    {
      name: "Utkarsh Maurya",
      company: "CareerBay",
      companyLogo: "careerbay",
      fromRole: "BSc Student",
      toRole: "SEO Intern",
      date: "July 2024",
      image: "https://via.placeholder.com/200x200?text=Utkarsh",
    },
  ];

  return (
    <section className="success-stories-section">
      <Container>
        <h2 className="text-center text-white mb-3 fw-bold">
          Our Success Stories
        </h2>
        <p className="text-center text-white mb-5">
          Students who achieved remarkable career transitions through our
          program
        </p>

        <div className="success-carousel">
          {stories.map((story, index) => (
            <div className="success-card" key={index}>
              <div className="success-image-wrapper">
                <img
                  src={story.image}
                  alt={story.name}
                  className="success-image"
                />
              </div>
              <div className="success-info">
                <h5 className="success-name">{story.name}</h5>
                <div className="company-logo-badge">
                  <span className="company-name">{story.companyLogo}</span>
                </div>
                <div className="success-date">
                  <span className="date-icon">📅</span>
                  <span>{story.date}</span>
                </div>
                <div className="success-transition">
                  <div className="transition-role from-role">
                    {story.fromRole}
                  </div>
                  <div className="transition-arrow">
                    <span className="arrow-icon">→</span>
                  </div>
                  <div className="transition-role to-role">{story.toRole}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default SuccessStories;
