import React from "react";
import { Container, Button } from "react-bootstrap";
import { BsStarFill, BsDownload } from "react-icons/bs";
import { FaUsers } from "react-icons/fa";
import "./Hero.css";

const Hero = () => {
  return (
    <section className="hero-section">
      <Container className="py-5">
        <div className="text-center mb-4">
          <img
            src="https://webcdn.imarticus.org/mycaptain/mycaptain-logo_1111.webp"
            alt="MyCaptain by Imarticus Learning"
            height="50"
            className="hero-logo-img"
          />
        </div>

        <h1 className="hero-title text-center mb-3">
          Become a Digital Marketer in
          <br />
          18 Weeks
        </h1>

        <p className="hero-subtitle text-center mb-4">
          MyCaptain Digital Marketing Program with Job Assurance
        </p>

        {/* Buttons */}
        <div className="hero-buttons-container">
          <Button className="btn-apply-now-hero">Apply Now</Button>
          <Button className="btn-download-brochure-hero">
            <BsDownload className="me-2" />
            Download Brochure
          </Button>
        </div>
      </Container>
    </section>
  );
};

export default Hero;
