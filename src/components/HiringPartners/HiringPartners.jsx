import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./HiringPartners.css";

const HiringPartners = () => {
  const partners = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

  return (
    <section className="hiring-partners-section">
      <Container className="py-5">
        <h2 className="text-center mb-5 fw-bold section-title">
          1000+ Hiring Partners
        </h2>
        <Row className="g-3 justify-content-center">
          {partners.map((num) => (
            <Col lg={2} md={3} sm={4} xs={4} key={num}>
              <div className="partner-logo-box">
                <img
                  src={`https://cdn.pegasus.imarticus.org/Mycaptain/hiringPartners/${num}.webp`}
                  alt={`Partner ${num}`}
                  className="img-fluid partner-logo-img"
                />
              </div>
            </Col>
          ))}
        </Row>
        <p className="text-center mt-4 text-muted fst-italic and-more-text">
          and more
        </p>
      </Container>
    </section>
  );
};

export default HiringPartners;
