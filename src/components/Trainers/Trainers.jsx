import React from "react";
import { Container } from "react-bootstrap";
import "./Trainers.css";

const Trainers = () => {
  const trainers = [
    {
      name: "Srilaxmi Madhu Sudhan",
      role: "Assistant Brand Manager",
      company: "redBus",
      image: "https://via.placeholder.com/300x300?text=Trainer1",
    },
    {
      name: "Shashank Shekhar",
      role: "Growth Marketer",
      company: "masai",
      image: "https://via.placeholder.com/300x300?text=Trainer2",
    },
    {
      name: "Sarthak Rohilla",
      role: "Product Specialist",
      company: "Cognizant",
      image: "https://via.placeholder.com/300x300?text=Trainer3",
    },
    {
      name: "Abhisht Pathak",
      role: "Growth & Digital Experience",
      company: "CRED",
      image: "https://via.placeholder.com/300x300?text=Trainer4",
    },
    {
      name: "Ashi goyal",
      role: "Marketing Manager",
      company: "rapido",
      image: "https://via.placeholder.com/300x300?text=Trainer5",
    },
  ];

  return (
    <section className="trainers-section">
      <Container>
        <h2 className="text-center text-white mb-3 fw-bold">
          Meet Your Trainers
        </h2>
        <p className="text-center text-white mb-5">
          You will be mentored by practitioners who are masters of their trade
        </p>

        <div className="trainers-carousel">
          {trainers.map((trainer, index) => (
            <div className="trainer-card" key={index}>
              <div className="trainer-image-wrapper">
                <img
                  src={trainer.image}
                  alt={trainer.name}
                  className="trainer-image"
                />
                <div className="company-logo">
                  <span className="company-name">{trainer.company}</span>
                </div>
              </div>
              <div className="trainer-info">
                <h5 className="trainer-name">{trainer.name}</h5>
                <p className="trainer-role">{trainer.role}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
};

export default Trainers;
