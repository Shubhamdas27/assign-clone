import React from "react";
import { Container, Row, Col, Button } from "react-bootstrap";
import "./UpcomingBatches.css";

const UpcomingBatches = () => {
  return (
    <section className="upcoming-batches-section">
      <Container>
        <h2 className="text-center mb-2 fw-bold">Upcoming Batches</h2>
        <p className="text-center text-muted mb-5">
          We offer both offline and online classes, you can find the details
          about the upcoming batches here.
        </p>

        <Row className="g-4 justify-content-center">
          <Col lg={5} md={6}>
            <div className="batch-card">
              <h4 className="batch-type">ONLINE BATCH</h4>
              <div className="batch-price">
                <span className="original-price">₹1,75,000</span>
                <span className="discounted-price">
                  ₹1,60,000 (All Inclusive)
                </span>
              </div>
              <div className="batch-info">
                <strong>Upcoming Batch</strong>
                <div className="batch-date">📅 October</div>
              </div>
              <Button className="btn-batch-apply">Apply Now</Button>
            </div>
          </Col>

          <Col lg={5} md={6}>
            <div className="batch-card">
              <h4 className="batch-type">OFFLINE CLASSROOM BATCH</h4>
              <div className="batch-price">
                <span className="original-price">₹1,75,000</span>
                <span className="discounted-price">
                  ₹1,60,000 (All Inclusive)
                </span>
              </div>
              <div className="batch-info">
                <strong>Upcoming Batch</strong>
                <div className="batch-date">📅 October</div>
              </div>
              <Button className="btn-batch-apply">Apply Now</Button>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default UpcomingBatches;
