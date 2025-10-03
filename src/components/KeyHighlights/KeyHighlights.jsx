import React from "react";
import { Container, Row, Col, Form, Button } from "react-bootstrap";
import HighlightCard from "./HighlightCard";
import "./KeyHighlights.css";

const KeyHighlights = () => {
  const highlights = [
    {
      number: "1600+",
      label: "Students Placed",
    },
    {
      number: "12LPA",
      label: "Highest CTC",
    },
    {
      number: "10",
      label: "Assured Interviews",
    },
    {
      number: "1000+",
      label: "Hiring partners",
    },
  ];

  return (
    <section className="key-highlights-section">
      <Container className="py-5">
        <Row>
          <Col lg={7} md={12} className="mb-4 mb-lg-0">
            <h2 className="text-white mb-5 fw-bold section-title">
              Key Highlights
            </h2>
            <Row className="g-4">
              {highlights.map((highlight, index) => (
                <Col lg={6} md={6} sm={6} xs={12} key={index}>
                  <HighlightCard
                    number={highlight.number}
                    label={highlight.label}
                  />
                </Col>
              ))}
            </Row>
          </Col>

          <Col lg={5} md={12}>
            <div className="apply-form-container">
              <h4 className="form-title">
                Apply For The{" "}
                <span className="highlight-text-white">
                  MyCaptain Digital Marketing Job Assurance Program
                </span>
              </h4>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control type="text" placeholder="Enter your name" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Email ID</Form.Label>
                  <Form.Control type="email" placeholder="Enter your email" />
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Mobile Number</Form.Label>
                  <div className="phone-input-group">
                    <Form.Select className="country-code" defaultValue="+91">
                      <option value="+91">India (+91)</option>
                      <option value="+1">USA (+1)</option>
                      <option value="+44">UK (+44)</option>
                    </Form.Select>
                    <Form.Control
                      type="tel"
                      placeholder="Mobile number"
                      className="phone-number"
                    />
                  </div>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Question</Form.Label>
                  <Form.Select>
                    <option>Number-Qualified?</option>
                    <option>Are you a graduate?</option>
                    <option>Current working status?</option>
                  </Form.Select>
                </Form.Group>

                <Form.Group className="mb-3">
                  <Form.Label>Professional Experience</Form.Label>
                  <Form.Select>
                    <option>Select experience</option>
                    <option>Fresher</option>
                    <option>0-1 years</option>
                    <option>1-3 years</option>
                    <option>3+ years</option>
                  </Form.Select>
                </Form.Group>

                <Button className="btn-submit-form w-100">Next</Button>
              </Form>
            </div>
          </Col>
        </Row>
      </Container>
    </section>
  );
};

export default KeyHighlights;
