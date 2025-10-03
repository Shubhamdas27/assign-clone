import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./Pricing.css";

const Pricing = () => {
  return (
    <section className="pricing-section">
      <Container>
        <div className="pricing-banner">
          <Row className="align-items-center">
            <Col lg={8} md={7}>
              <h3 className="pricing-title">
                MyCaptain Digital Marketing
                <br />
                Job Assurance Program
              </h3>
              <div className="pricing-details">
                <span className="price-original">₹1,75,000/-</span>
                <span className="price-discounted">Rs. 1,60,000/-</span>
              </div>
              <p className="pricing-subtext">
                Get this program for as low as ₹8000/- on No Cost EMI
              </p>
              <div className="pricing-actions">
                <Button className="btn-enroll">Enroll at ₹100 now</Button>
                <Button className="btn-scholarship">
                  Apply for scholarships
                </Button>
              </div>
            </Col>
            <Col lg={4} md={5} className="text-end">
              <div className="pricing-info-box">
                <h5>Schedule</h5>
                <p className="info-highlight">18 weeks Program</p>
                <h5>Cohort Intake</h5>
                <p className="info-highlight">30 Seats</p>
                <h5>Upcoming Cohort</h5>
                <p className="info-highlight">October Batch</p>
              </div>
            </Col>
          </Row>
        </div>
      </Container>
    </section>
  );
};

export default Pricing;
