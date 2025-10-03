import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import { BsPlayCircleFill } from "react-icons/bs";
import "./VideoTestimonials.css";

const VideoTestimonials = () => {
  const videos = [
    {
      name: "Aastha",
      program: "MyCaptain Digital Marketing Program",
      thumbnail: "https://via.placeholder.com/300x400",
    },
    {
      name: "Nivedita Anil",
      program: "MyCaptain Digital Marketing Program",
      thumbnail: "https://via.placeholder.com/300x400",
    },
    {
      name: "Piyush Agarwal",
      program: "MyCaptain Digital Marketing Program",
      thumbnail: "https://via.placeholder.com/300x400",
    },
    {
      name: "Suraj",
      program: "MyCaptain Digital Marketing Program",
      thumbnail: "https://via.placeholder.com/300x400",
    },
  ];

  return (
    <section className="video-testimonials-section">
      <Container>
        <h2 className="text-center mb-3 fw-bold">Love From Our Students</h2>
        <p className="text-center text-muted mb-5">
          Students talk about it feels like to go through the MyCaptain Digital
          Marketing Job assurance program
        </p>

        <Row className="g-4 justify-content-center">
          {videos.map((video, index) => (
            <Col lg={3} md={6} sm={6} key={index}>
              <div className="video-card">
                <div className="video-thumbnail">
                  <img src={video.thumbnail} alt={video.name} />
                  <div className="play-overlay">
                    <BsPlayCircleFill className="play-icon" />
                  </div>
                  <div className="mycaptain-badge">myCaptain</div>
                </div>
                <div className="video-info">
                  <h5 className="video-name">{video.name}</h5>
                  <p className="video-program">{video.program}</p>
                </div>
              </div>
            </Col>
          ))}
        </Row>
      </Container>
    </section>
  );
};

export default VideoTestimonials;
