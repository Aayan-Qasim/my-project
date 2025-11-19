import React from "react";
import "./AboutSection.css";
import about from "/img/about.png";
import flag from "/img/flag.png";
import { FaArrowCircleRight } from "react-icons/fa";

const AboutSection = () => {
  return (
    <section className="about-section">
      <div className="about-container">
        {/* Left Content */}
        <div className="about-content">
          <div className="about-heading">
            <img src={flag} alt="Canada Flag" className="flag" />
            <h2>About MAKS INTERNATIONAL.</h2>
          </div>

          <p className="about-text">
            <strong>MAKSINTERNATIONAL.</strong> by having the strategic alliances with
            the world’s renowned manufacturers/suppliers and stockiest, provides
            the comprehensive procurement services and fulfill the complex and
            package based requirements by outsourcing, consolidating and
            delivering the materials according to the project schedules and
            deadlines given by the customers. We operate on the philosophy that
            provides the value addition to all of its stakeholders to have
            continuous growth and expansion of business to the global market.
          </p>

          <button className="learn-more-btn">
            <FaArrowCircleRight className="icon" /> Learn More
          </button>
        </div>

        {/* Right Image */}
        <div className="about-image">
          <img src={about} alt="About Deemas" />
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
