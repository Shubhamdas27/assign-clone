import React from "react";
import { Container, Accordion } from "react-bootstrap";
import { BsCircleFill } from "react-icons/bs";
import "./Curriculum.css";

const Curriculum = () => {
  const modules = [
    {
      title: "Welcoming to the Digital Marketing Pro Course",
      classCount: "14 live classes",
      subjects: "6 Project",
      topics: [
        "Network & Slack Training Session",
        "Know your Self Assessment",
        "Business Models and Competitor Research",
        "How to create a Customer Persona?",
        "Captain Collab: Building Customer Personas with Research & Data",
        "Minor Project: Brand Analysis for brands like Zoom & Lenskart",
        "Understanding Marketing Funnels",
        "Success Metrics of a Funnel",
        "Captain Collab: Marketing Funnels & Metrics",
        "Identifying the right career fit for you in Digital Marketing",
      ],
    },
    {
      title: "Fundamentals of Digital Marketing",
      classCount: "14 live classes",
      subjects: "6 Project",
      topics: [
        "Introduction to Digital Marketing Landscape",
        "Understanding Digital Marketing Channels",
        "Creating a Digital Marketing Strategy",
        "Content Marketing Fundamentals",
        "Email Marketing Basics",
        "Marketing Automation Tools",
        "Analytics and Measurement",
        "Customer Journey Mapping",
        "Brand Positioning Online",
        "Competitive Analysis in Digital Space",
      ],
    },
    {
      title: "Social Media Marketing",
      classCount: "14 live classes",
      subjects: "4 Project",
      topics: [
        "Introduction to Social Media Marketing",
        "Understanding different Social Media Platforms",
        "Creating a Social Media Strategy",
        "Content Creation for Social Media",
        "Social Media Analytics and Metrics",
        "Facebook & Instagram Marketing",
        "LinkedIn Marketing for B2B",
        "Twitter Marketing Strategies",
        "Social Media Advertising",
        "Community Management and Engagement",
      ],
    },
    {
      title: "Search Engine Optimization",
      classCount: "14 live classes",
      subjects: "4 Project",
      topics: [
        "Introduction to SEO",
        "How Search Engines Work",
        "Keyword Research and Analysis",
        "On-Page SEO Techniques",
        "Off-Page SEO and Link Building",
        "Technical SEO",
        "Local SEO Strategies",
        "SEO Tools and Analytics",
        "Content Optimization for SEO",
        "SEO Best Practices and Algorithm Updates",
      ],
    },
    {
      title: "Performance Marketing",
      classCount: "14 live classes",
      subjects: "4 Project",
      topics: [
        "Introduction to Performance Marketing",
        "Google Ads Platform Overview",
        "Keyword Research for PPC",
        "Creating Effective Ad Campaigns",
        "Ad Copywriting Best Practices",
        "Bidding Strategies and Budget Management",
        "Quality Score Optimization",
        "Google Display Network",
        "Remarketing and Retargeting",
        "Campaign Analytics and Optimization",
      ],
    },
  ];

  return (
    <section className="curriculum-section">
      <Container className="py-5">
        <h2 className="text-center mb-2 fw-bold section-title">
          Program Curriculum
        </h2>
        <p className="text-center text-muted mb-5 section-subtitle">
          Our curriculum is designed to make you a finest marketer
        </p>

        <Accordion defaultActiveKey="0" className="curriculum-accordion">
          {modules.map((module, index) => (
            <Accordion.Item eventKey={index.toString()} key={index}>
              <Accordion.Header>
                <div className="accordion-header-content">
                  <span className="module-title">{module.title}</span>
                  <div className="module-meta">
                    <span className="module-badge orange-badge">
                      <BsCircleFill className="badge-icon" />
                      {module.classCount}
                    </span>
                    <span className="module-badge green-badge">
                      <BsCircleFill className="badge-icon" />
                      {module.subjects}
                    </span>
                  </div>
                </div>
              </Accordion.Header>
              <Accordion.Body>
                <ul className="curriculum-list">
                  {module.topics.map((topic, topicIndex) => (
                    <li key={topicIndex}>✓ {topic}</li>
                  ))}
                </ul>
              </Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </section>
  );
};

export default Curriculum;
