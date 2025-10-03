import React from "react";
import { Navbar as BsNavbar, Container, Nav } from "react-bootstrap";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      {/* Logo Header Section */}
      <div className="logo-header">
        <Container>
          <div className="logo-container">
            <img
              src="/newIL12.svg"
              alt="Imarticus Learning"
              className="navbar-logo"
            />
          </div>
        </Container>
      </div>

      {/* Navigation Section */}
      <BsNavbar expand="lg" sticky="top" className="custom-navbar shadow-sm">
        <Container>
          <BsNavbar.Toggle aria-controls="basic-navbar-nav" />
          <BsNavbar.Collapse id="basic-navbar-nav">
            <Nav className="mx-auto">
              <Nav.Link href="#overview" className="nav-link-custom">
                Overview
              </Nav.Link>
              <Nav.Link href="#hiring-partners" className="nav-link-custom">
                Hiring Partners
              </Nav.Link>
              <Nav.Link href="#curriculum" className="nav-link-custom">
                Curriculum
              </Nav.Link>
              <Nav.Link href="#trainers" className="nav-link-custom">
                Trainers
              </Nav.Link>
              <Nav.Link href="#projects" className="nav-link-custom">
                Projects
              </Nav.Link>
              <Nav.Link href="#success-stories" className="nav-link-custom">
                Success stories
              </Nav.Link>
              <Nav.Link href="#pricing" className="nav-link-custom">
                Pricing
              </Nav.Link>
              <Nav.Link href="#faqs" className="nav-link-custom">
                FAQs
              </Nav.Link>
            </Nav>
          </BsNavbar.Collapse>
        </Container>
      </BsNavbar>
    </div>
  );
};

export default Navbar;
