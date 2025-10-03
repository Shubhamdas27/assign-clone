import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Accreditation.css";

const Accreditation = () => {
  return (
    <section className="accreditation-section">
      <Container>
        <h2 className="text-center mb-5 fw-bold">We are Accredited by</h2>
        <Row className="justify-content-center align-items-center g-5">
          <Col lg={3} md={6} sm={6} className="text-center">
            <div className="accreditation-item">
              <img
                src="https://via.placeholder.com/150x80?text=Google+for+Education"
                alt="Google for Education"
              />
              <p className="accred-subtitle">Officially Authorized Partner</p>
            </div>
          </Col>
          <Col lg={3} md={6} sm={6} className="text-center">
            <div className="accreditation-item">
              <img
                src="https://via.placeholder.com/150x80?text=NSDC"
                alt="NSDC"
              />
              <p className="accred-subtitle">Official Training Partner</p>
            </div>
          </Col>
          <Col lg={3} md={6} sm={6} className="text-center">
            <div className="accreditation-item">
              <img
                src="https://via.placeholder.com/150x80?text=Skill+India"
                alt="Skill India"
              />
              <p className="accred-subtitle">Skill India</p>
            </div>
          </Col>
          <Col lg={3} md={6} sm={6} className="text-center">
            <div className="accreditation-item">
              <img
                src="https://via.placeholder.com/150x80?text=NSR+CSL"
                alt="NSR CSL"
              />
              <p className="accred-subtitle">Provisionally Incubated</p>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default Accreditation;
