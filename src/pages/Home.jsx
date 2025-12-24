import React from "react";
import Navbar from "../components/Navbar";
import IntroSection from "../components/IntroSection";
import FeatureHighlights from "../components/FeatureHighlights";
import Testimonials from "../components/Testimonials";
import HowItWorks from "../components/HowItWorks";
import BuiltFor from "../components/BuiltFor";
import Subscribe from "../components/Subscribe";
import Footer from "../components/Footer";
export default function Home() {
  return (
    <div>
      {/* <Navbar /> */}
      <IntroSection />
      <FeatureHighlights />
      <Testimonials />
      <BuiltFor />
      <HowItWorks />
      <Subscribe />
      <Footer />
    </div>
  );
}
