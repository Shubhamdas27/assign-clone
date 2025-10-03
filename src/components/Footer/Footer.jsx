import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import {
  BsFacebook,
  BsTwitter,
  BsLinkedin,
  BsInstagram,
  BsYoutube,
} from "react-icons/bs";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer-section">
      <Container>
        <Row className="gy-4">
          {/* Company Info */}
          <Col lg={4} md={6}>
            <div className="footer-brand">
              <img
                src="https://webcdn.imarticus.org/mycaptain/mycaptain-logo_1111.webp"
                alt="MyCaptain"
                height="40"
                className="mb-3"
              />
              <p className="footer-text">
                Imarticus Learning is India's leading professional education
                company, empowering people to transform and accelerate their
                careers.
              </p>
              <div className="footer-social">
                <h5 className="mb-3">Follow us on</h5>
                <div className="social-icons">
                  <a href="#" className="social-icon">
                    <BsFacebook />
                  </a>
                  <a href="#" className="social-icon">
                    <BsTwitter />
                  </a>
                  <a href="#" className="social-icon">
                    <BsLinkedin />
                  </a>
                  <a href="#" className="social-icon">
                    <BsInstagram />
                  </a>
                  <a href="#" className="social-icon">
                    <BsYoutube />
                  </a>
                </div>
              </div>
            </div>
          </Col>

          {/* Quick Links */}
          <Col lg={2} md={6}>
            <div className="footer-links">
              <h5>Quick Links</h5>
              <ul>
                <li>
                  <a href="#">About Us</a>
                </li>
                <li>
                  <a href="#">Programs</a>
                </li>
                <li>
                  <a href="#">Success Stories</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Contact Us</a>
                </li>
              </ul>
            </div>
          </Col>

          {/* Programs */}
          <Col lg={3} md={6}>
            <div className="footer-links">
              <h5>Popular Programs</h5>
              <ul>
                <li>
                  <a href="#">Digital Marketing</a>
                </li>
                <li>
                  <a href="#">Data Science</a>
                </li>
                <li>
                  <a href="#">Business Analytics</a>
                </li>
                <li>
                  <a href="#">Financial Modelling</a>
                </li>
                <li>
                  <a href="#">Investment Banking</a>
                </li>
              </ul>
            </div>
          </Col>

          {/* Download App */}
          <Col lg={3} md={6}>
            <div className="footer-app">
              <h5>Download our app</h5>
              <p className="footer-text mb-3">
                Learn on the go with our mobile app
              </p>
              <a href="#" className="app-btn mb-2">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/7/78/Google_Play_Store_badge_EN.svg/2560px-Google_Play_Store_badge_EN.svg.png"
                  alt="Google Play"
                  height="45"
                />
              </a>
              <a href="#" className="app-btn">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Download_on_the_App_Store_Badge.svg/2560px-Download_on_the_App_Store_Badge.svg.png"
                  alt="App Store"
                  height="45"
                />
              </a>
            </div>
          </Col>
        </Row>

        <hr className="footer-divider" />

        {/* Bottom Bar */}
        <Row className="footer-bottom">
          <Col md={6} className="text-center text-md-start mb-3 mb-md-0">
            <p className="mb-0">
              © 2024 Imarticus Learning. All rights reserved.
            </p>
          </Col>
          <Col md={6} className="text-center text-md-end">
            <a href="#" className="footer-link me-3">
              Privacy Policy
            </a>
            <a href="#" className="footer-link me-3">
              Terms & Conditions
            </a>
            <a href="#" className="footer-link">
              Refund Policy
            </a>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
