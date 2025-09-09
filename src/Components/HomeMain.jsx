import React from "react";
import Navbar from "./Navbar";
import HeroSection from "./HeroSection";
import AboutSection from "./AboutSection";
import Services from "./Services";
import StatsSection from "./StatsSection";
import WhyChooseUs from "./WhyChooseUs";
import LogoSection from "./LogoSection";
import CtaSection from "./CtaSection";
import WorkProcess from "./WorkProcess";
import Testimonials from "./Testimonials";
import LatestNews from "./LatestNews";
import CallToAction from "./CallToAction";
import Footer from "./Footer";

const HomeMain = () => {
  return (
    <div>
      
      <HeroSection />
      <AboutSection />
      <Services />
      <StatsSection />
      <WhyChooseUs />
      <LogoSection />
      <CtaSection />
      <WorkProcess />
      <Testimonials />
      <LatestNews />
      <CallToAction />
   
    </div>
  );
};

export default HomeMain;
