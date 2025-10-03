import React, { useState, useEffect } from "react";
import { Container, Button } from "react-bootstrap";
import { BsQuestionCircle } from "react-icons/bs";
import "./StickyFooter.css";

const StickyFooter = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Show sticky footer after scrolling past hero section (around 600px)
      if (window.scrollY > 600) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div className={`sticky-footer ${isVisible ? "visible" : ""}`}>
      <Container>
        <div className="sticky-footer-content">
          <div className="sticky-footer-left">
            {/* Optional: Add any left content here */}
          </div>
          <div className="sticky-footer-center">
            <Button className="btn-download-brochure">Download Brochure</Button>
          </div>
          <div className="sticky-footer-right">
            <Button className="btn-help">
              <BsQuestionCircle className="help-icon" />
              Help
            </Button>
          </div>
        </div>
      </Container>
    </div>
  );
};

export default StickyFooter;
