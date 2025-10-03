import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import "./Tools.css";

const Tools = () => {
  const tools = [
    "Sitechecker",
    "SparkToro",
    "Screaming Frog",
    "SocialBlade",
    "YouTube",
    "Canva",
    "Hootsuite",
    "Google Analytics",
    "Google Ads",
    "Meta",
    "Buffer",
    "Ubersuggest",
    "ChatGPT",
    "LinkedIn",
    "HubSpot",
    "SEMrush",
  ];

  return (
    <section className="tools-section">
      <Container>
        <div className="tools-grid">
          {tools.map((tool, index) => (
            <div key={index} className="tool-badge">
              {tool}
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Tools;
