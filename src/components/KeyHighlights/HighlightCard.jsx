import React from "react";
import { Card } from "react-bootstrap";

const HighlightCard = ({ number, label }) => {
  return (
    <Card className="highlight-card h-100 text-center border-0">
      <Card.Body className="d-flex flex-column justify-content-center align-items-center">
        <h2 className="highlight-number mb-2">{number}</h2>
        <p className="highlight-label mb-0">{label}</p>
      </Card.Body>
    </Card>
  );
};

export default HighlightCard;
