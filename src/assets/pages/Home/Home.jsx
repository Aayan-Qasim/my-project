import React from "react";
// import Navbar from "../../components/Navbar/Navbar";
import HeroSlider from "../../components/Hero/HeroSlider";
import AboutSection from "../../components/About/AboutSection";
import ProductRange from "../../components/Product/ProductRange";
import ServiceSection from "../../components/Service/ServiceSection";
import IndustriesSection from "../../components/Industries/IndustriesSection";
import ContactBanner from "../../components/Contact/ContactBanner";
// import Footer from "../../components/Footer/Footer";

const Home = () => {
  return (
    <>
      {/* <Navbar /> */}
      <HeroSlider />
      <AboutSection />
      <ProductRange />
      <ServiceSection />
      <IndustriesSection />
      <ContactBanner/>
      {/* <Footer/> */}
    </>
  );
};

export default Home;
