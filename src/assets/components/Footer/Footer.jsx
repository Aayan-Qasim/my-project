import React from "react";
import "./Footer.css";
import {
  FaMapMarkerAlt,
  FaPhoneAlt,
  FaEnvelope,
  FaArrowUp,
  FaSkype,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";
import logo from "/img/logo.png";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="footer">
      <div className="footer-overlay">
        <div className="footer-container">
          {/* --- Vision Section --- */}
          <div className="footer-vision">
            <h3>Our Vision</h3>
            <div className="vision-header">
              <img src={logo} alt="Deemas Logo" className="footer-logo" />
              <div>
                <h4>MAKSINTERNATIONAL.</h4>
                <p>Global Supply Chain Partner</p>
              </div>
            </div>
            <p className="vision-text">
              <em>
                To provide efficient and effective services to our valued
                customers around the globe as per their requirements with
                honesty and professionalism.
              </em>
            </p>
            <p className="vision-subtext">
              To help our clients design solutions that not only solve problems,
              but also reduce costs and improve productivity. This approach
              combined with a vested interest in our clients’ long-term success
              guarantees a lifelong partnership.
            </p>
          </div>

          {/* --- Quick Links --- */}
          <div className="footer-links">
            <h3>Quick Links</h3>
            <ul>
              <li>
                <a href="#">Introduction</a>
              </li>
              <li>
                <a href="#">Vision & Values</a>
              </li>
              <li>
                <a href="#">Industries Served</a>
              </li>
              <li>
                <a href="#">Quality Policy</a>
              </li>
              <li>
                <a href="#">Contact Us</a>
              </li>
            </ul>
          </div>

          {/* --- Quick Contact --- */}
          <div className="footer-contact">
            <h3>Quick Contact</h3>
            <ul>
              <li>
                <FaMapMarkerAlt className="icon" /> ________________
                <br />
                ______________
              </li>
              <li>
                <FaPhoneAlt className="icon" /> ___________________
              </li>
              <li>
                <FaEnvelope className="icon" /> ____________________
              </li>
            </ul>
          </div>
        </div>

        {/* --- Bottom Line --- */}
        <div className="footer-bottom">
          <p>© MAKSINTERNATIONAL, Pakistan. All Rights Reserved.</p>
          <p>
            Powered by: <span className="powered">D-Media Solutions</span>
          </p>
        </div>

        {/* --- Social Icons --- */}
        <div className="footer-social">
          <FaSkype />
          <FaFacebookF />
          <FaLinkedinIn />
        </div>

        {/* --- Back to Top Button (only visible in footer) --- */}
        <div className="footer-scroll">
          <button className="scroll-top" onClick={scrollToTop}>
            <FaArrowUp className="scroll-icon" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
