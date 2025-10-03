import React from "react";
import { Container } from "react-bootstrap";
import "./Certification.css";

const Certification = () => {
  return (
    <section className="certification-section">
      <Container>
        <h2 className="text-center mb-3 fw-bold">
          Get Industry Recognised Certification
        </h2>
        <p className="text-center text-muted mb-5">
          Showcase your expertise with our prestigious Certification
        </p>

        <div className="certificate-display">
          <div className="certificate-frame">
            <div className="certificate-header">
              <div className="mycaptain-logo">
                <div className="logo-container">
                  <div className="orange-icon">🎓</div>
                  <span className="mycaptain-text">mycaptain</span>
                </div>
                <div className="by-text">
                  <span className="by">by</span>
                  <span className="mycaptain-small">myCaptain</span>
                </div>
              </div>
            </div>

            <div className="imarticus-branding">
              <h3 className="imarticus-title">BY IMARTICUS LEARNING</h3>
              <div className="divider-line"></div>
            </div>

            <h2 className="certificate-title">Certification of Completion</h2>

            <h3 className="certificate-name">Rohini Ramachandran</h3>

            <p className="certificate-text">
              has successfully completed an intensive course
            </p>

            <h4 className="certificate-program">
              MyCaptain Digital Marketing Program
            </h4>

            <div className="certificate-footer">
              <div className="certificate-seal">
                <div className="medal-icon">🏅</div>
              </div>
              <div className="certificate-signatures">
                <div className="signature-line"></div>
                <div className="signature-line"></div>
              </div>
            </div>

            <div className="certificate-bottom-bar">
              Knowledge System · www.mycaptain.com · March 2023
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
};

export default Certification;
