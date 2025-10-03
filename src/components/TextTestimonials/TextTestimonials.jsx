import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";
import { BsStarFill } from "react-icons/bs";
import "./TextTestimonials.css";

const TextTestimonials = () => {
  const testimonials = [
    {
      name: "Roshni Singh",
      date: "21st March",
      rating: 5,
      text: "I opted for the weekend batch and despite having to learn over Zoom, I found each class interactive and engaging. The mentors ensured that they were available to all of us beyond class timings and patiently answered each and every doubt we had. They taught us all the best practices and made us work on real-world projects, which really made the course worthwhile.",
      image: "https://via.placeholder.com/80",
    },
    {
      name: "Utkarsh Maurya",
      date: "6th April",
      rating: 5,
      text: "I highly recommend the Digital Marketing course by MyCaptain. The course content is well-structured and covers all the essential aspects of digital marketing. The instructors are very knowledgeable and helpful. The practical projects gave me hands-on experience, and the placement assistance was excellent. I secured a job within 2 months of completing the course.",
      image: "https://via.placeholder.com/80",
    },
    {
      name: "Neetu Bhardwaj",
      date: "18th February",
      rating: 5,
      text: "One of the best investments I made for my career. The Digital Marketing Program helped me transition from a traditional marketing role to a digital marketing specialist. The mentors were always supportive, and the curriculum was updated with the latest industry trends. I especially loved the live projects and the insights shared by industry experts.",
      image: "https://via.placeholder.com/80",
    },
    {
      name: "Pranshu Gupta",
      date: "3rd May",
      rating: 5,
      text: "Excellent program! The way they teach complex concepts in simple terms is commendable. From SEO to social media marketing, from Google Ads to analytics - everything is covered comprehensively. The best part is the job assurance program that gave me confidence to make a career switch. Thank you MyCaptain team for this amazing journey!",
      image: "https://via.placeholder.com/80",
    },
  ];

  return (
    <section className="text-testimonials-section">
      <Container>
        <h2 className="text-center mb-3 fw-bold">
          Testimonials From Our Students
        </h2>
        <p className="text-center text-muted mb-5">
          Read what our students have to say about their learning experience
        </p>

        <Row className="g-4">
          {testimonials.map((testimonial, index) => (
            <Col lg={6} md={12} key={index}>
              <Card className="testimonial-card">
                <Card.Body>
                  <div className="d-flex align-items-center mb-3">
                    <img
                      src={testimonial.image}
                      alt={testimonial.name}
                      className="testimonial-avatar"
                    />
                    <div className="ms-3">
                      <h5 className="testimonial-name mb-1">
                        {testimonial.name}
                      </h5>
                      <p className="testimonial-date mb-0">
                        {testimonial.date}
                      </p>
                    </div>
                  </div>
                  <div className="testimonial-rating mb-3">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <BsStarFill key={i} className="star-icon" />
                    ))}
                  </div>
                  <p className="testimonial-text">{testimonial.text}</p>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default TextTestimonials;
