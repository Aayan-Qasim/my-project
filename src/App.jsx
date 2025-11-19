import React from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./assets/components/Navbar/Navbar";
import Home from "./assets/pages/Home/Home";
import Footer from "./assets/components/Footer/Footer";
import WhatsAppButton from "./assets/components/WhatsAppButton/WhatsAppButton";
import Introduction from "./assets/pages/About/Introduction";
import Products from "./assets/pages/Product/Products";
import IndustriesServed from "./assets/pages/Industries/IndustriesServed";
import Contact from "./assets/pages/Contact/Contact";
import Vision from "./assets/pages/Vision/Vision";
import Services from "./assets/pages/Services/Services";
import QualityPolicy from "./assets/pages/QualityPolicy/QualityPolicy";
import Profile from "./assets/pages/Profile/Profile";

const App = () => {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/introduction" element={<Introduction />} />
        {/* <Route path="/about" element={<About />} /> */}
        <Route path="/vision" element={<Vision />} />
        <Route path="/services" element={<Services />} />
        <Route path="/products/:category" element={<Products />} />
        <Route path="/industries" element={<IndustriesServed />} />
        <Route path="/quality-policy" element={<QualityPolicy />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>
      <WhatsAppButton />
      <Footer />
    </>
  );
};

export default App;
