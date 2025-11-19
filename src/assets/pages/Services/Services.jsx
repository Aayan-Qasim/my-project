import React from "react";
import { Link } from "react-router-dom";
import "./Services.css";

const Services = () => {
  return (
    <>
      {/* === Banner Section === */}
      <section className="intro-banner">
        <div className="intro-banner-overlay">
          <h2>Services</h2>
          <div className="breadcrumb">
            <Link to="/">Home</Link> &nbsp;/&nbsp; <span>Services</span>
          </div>
        </div>
      </section>
          {/* Main Content */}
      <section className="vision-container">
        <div className="vision-left">
          <img src="/img/factory.jpg" alt="Vision" className="vision-img" />

          <h3>Our Vision</h3>
          <blockquote>
            To provide efficient and effective services to our valued customers
            around the globe as per their requirements with honesty and professionalism.
          </blockquote>

          <p>
            To help our clients design solutions that not only solve problems,
            but reduce costs and improve productivity. This approach combined
            with a vested interest in our clients’ long-term success guarantees
            a lifelong partnership.
          </p>

          <h3>Core Values</h3>

          <p><strong>Flexibility</strong><br />We thrive on the freedom of creativity and ingenuity, while enabling us to listen and be open to new ideas.</p>

          <p><strong>Integrity</strong><br />We demonstrate professionalism and reliability in every action we take.</p>

          <p><strong>Honesty</strong><br />We believe to be honest with our self, our customers and the company – with time, money and materials.</p>

          <p><strong>Team Work</strong><br />We work together with great passion, enthusiasm and camaraderie in an innovative, supportive and fun environment.</p>
        </div>

        {/* Right Sidebar */}
        <div className="vision-right">
          <h4>Products</h4>
          <ul className="product-list">
            <li>Oil & Gas Equipment</li>
            <li>Flow Control Products</li>
            <li>Industrial Process Equipment</li>
            <li>Instrumentation Products</li>
            <li>Electrical Products</li>
            <li>Mechanical & Electro-Mechanical</li>
            <li>Heavy/Construction Equipment</li>
            <li>Fire Fighting Products</li>
            <li>General Order Supplies</li>
          </ul>
          <img src="/img/vision-side.jpg" alt="Product" className="vision-side-img" />
        </div>
      </section>
      </>
  );
};

export default Services;
