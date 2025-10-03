import React from "react";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import KeyHighlights from "./components/KeyHighlights/KeyHighlights";
import Collaboration from "./components/Collaboration/Collaboration";
import HiringPartners from "./components/HiringPartners/HiringPartners";
import Curriculum from "./components/Curriculum/Curriculum";
import Tools from "./components/Tools/Tools";
import UpcomingBatches from "./components/UpcomingBatches/UpcomingBatches";
import Trainers from "./components/Trainers/Trainers";
import Portfolio from "./components/Portfolio/Portfolio";
import SuccessStories from "./components/SuccessStories/SuccessStories";
import Accreditation from "./components/Accreditation/Accreditation";
import Certification from "./components/Certification/Certification";
import Pricing from "./components/Pricing/Pricing";
import VideoTestimonials from "./components/VideoTestimonials/VideoTestimonials";
import TextTestimonials from "./components/TextTestimonials/TextTestimonials";
import FAQ from "./components/FAQ/FAQ";
import Footer from "./components/Footer/Footer";
import StickyFooter from "./components/StickyFooter/StickyFooter";

function App() {
  return (
    <div className="App">
      <Navbar />
      <Hero />
      <KeyHighlights />
      <Collaboration />
      <HiringPartners />
      <Curriculum />
      <Tools />
      <UpcomingBatches />
      <Trainers />
      <Portfolio />
      <SuccessStories />
      <Accreditation />
      <Certification />
      <Pricing />
      <VideoTestimonials />
      <TextTestimonials />
      <FAQ />
      <Footer />
      <StickyFooter />
    </div>
  );
}

export default App;
