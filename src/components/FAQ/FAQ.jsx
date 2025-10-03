import React from "react";
import { Container, Accordion } from "react-bootstrap";
import "./FAQ.css";

const FAQ = () => {
  const faqs = [
    {
      question: "Do I need a laptop?",
      answer:
        "Yes, you need a laptop with at least 4GB RAM and a stable internet connection to attend the live classes and complete the assignments.",
    },
    {
      question: "How will Placement Assurance work?",
      answer:
        "Upon successful completion of the program with a minimum attendance of 80%, you will be eligible for our placement assistance. We provide interview preparation, resume building, and job referrals to our 1000+ hiring partners. If you don't get placed within 6 months, we will refund your course fee as per our terms and conditions.",
    },
    {
      question: "What if I miss a class?",
      answer:
        "All live classes are recorded and made available within 24 hours. You can access the recordings anytime from your student dashboard. However, we recommend attending live classes for better interaction and doubt resolution.",
    },
    {
      question: "What is the batch size?",
      answer:
        "We maintain small batch sizes of 25-30 students to ensure personalized attention and effective learning. This helps our mentors to focus on each student's progress and provide individualized guidance.",
    },
    {
      question: "Will I get a certificate?",
      answer:
        "Yes, upon successful completion of the program, you will receive an industry-recognized certificate from Imarticus and MyCaptain. This certificate is valued by top companies and can be added to your LinkedIn profile and resume.",
    },
    {
      question: "Can I pay in installments?",
      answer:
        "Yes, we offer flexible payment options including No Cost EMI, Deferred Payment, and Scholarship opportunities. You can pay as low as ₹8,000 per month through our financing partners. Contact our admissions team for more details.",
    },
    {
      question: "What tools will I learn?",
      answer:
        "You will get hands-on training on 15+ industry-relevant tools including Google Analytics, Google Ads, Facebook Ads Manager, SEMrush, Ahrefs, Canva, Hootsuite, Mailchimp, WordPress, HubSpot, and more. All tools are covered with practical projects.",
    },
    {
      question: "Is this program suitable for beginners?",
      answer:
        "Absolutely! This program is designed for both beginners and professionals looking to upskill. We start with the fundamentals and gradually move to advanced concepts. Our mentors ensure that every student understands the concepts before moving forward.",
    },
  ];

  return (
    <section className="faq-section">
      <Container>
        <h2 className="text-center mb-3 fw-bold">Still have Doubts?</h2>
        <p className="text-center text-muted mb-5">
          Find answers to commonly asked questions about our program
        </p>

        <Accordion className="faq-accordion" defaultActiveKey="0">
          {faqs.map((faq, index) => (
            <Accordion.Item
              eventKey={index.toString()}
              key={index}
              className="faq-item"
            >
              <Accordion.Header className="faq-question">
                {faq.question}
              </Accordion.Header>
              <Accordion.Body className="faq-answer">
                {faq.answer}
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};

export default FAQ;
