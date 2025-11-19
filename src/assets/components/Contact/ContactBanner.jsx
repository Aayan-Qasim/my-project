import React from "react";
import "./ContactBanner.css";
import { FaPhoneAlt } from "react-icons/fa";

const ContactBanner = () => {
  return (
    <section className="contact-banner">
      <div className="contact-content">
        <h2>Not what you're looking for?</h2>
        <h3>We've got more...</h3>
        <p>
          Our expert service professionals will help you find the materials/products
          you need for your projects quickly and efficiently.
        </p>
        <button className="contact-btn">
          <FaPhoneAlt className="btn-icon" /> Contact Us Now
        </button>
      </div>
    </section>
  );
};

export default ContactBanner;
