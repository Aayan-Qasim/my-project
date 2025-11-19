import React, { useState, useRef } from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";
import logo from "/img/logo.png";
import {
  FaPhoneAlt,
  FaEnvelope,
  FaAngleDown,
  FaSkype,
  FaFacebookF,
  FaLinkedinIn,
} from "react-icons/fa";

const Navbar = () => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const timeoutRef = useRef(null);

  const handleMouseEnter = (menu) => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setActiveDropdown(menu);
  };

  const handleMouseLeave = () => {
    timeoutRef.current = setTimeout(() => setActiveDropdown(null), 200); // delay close
  };

  const handleClick = (menu) => {
    // Optional: toggle dropdown by click (for mobile or desktop)
    setActiveDropdown(activeDropdown === menu ? null : menu);
  };

  return (
    <header className="header">
      {/* --- Top Bar --- */}
      <div className="top-bar">
        <div className="left-info">
          <span>
            <FaPhoneAlt /> ___________
          </span>
          <span>
            <FaEnvelope /> ______________
          </span>
        </div>
        <div className="right-icons">
          <FaSkype />
          <FaFacebookF />
          <FaLinkedinIn />
        </div>
      </div>

      {/* --- Main Navbar --- */}
      <nav className="navbar">
        <div className="navbar-left">
          <img src={logo} alt="Deemas Logo" className="logo" />
          <div className="brand">
            <h2>MAKSINTERNATIONAL</h2>
            <p>Global Supply Chain Partner</p>
          </div>
        </div>

        <ul className="navbar-menu">
          <li>
            <Link to="/" className="active">
              Home
            </Link>
          </li>

          {/* --- The Company Dropdown --- */}
          <li
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("company")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" onClick={() => handleClick("company")}>
              The Company <FaAngleDown className="arrow" />
            </a>
            <ul
              className={`dropdown-menu ${
                activeDropdown === "company" ? "show" : ""
              }`}
              onMouseEnter={() => handleMouseEnter("company")}
              onMouseLeave={handleMouseLeave}
            >
              <li>
                <Link to="/introduction">Introduction</Link>
              </li>
              <li>
                <Link to="/vision">Vision &amp; Value</Link>
              </li>
              <li>
                <Link to="/services">Services</Link>
              </li>
            </ul>
          </li>

          {/* --- Products Dropdown --- */}
          <li
            className="dropdown"
            onMouseEnter={() => handleMouseEnter("products")}
            onMouseLeave={handleMouseLeave}
          >
            <a href="#" onClick={() => handleClick("products")}>
              Products <FaAngleDown className="arrow" />
            </a>
            <ul
              className={`dropdown-menu ${
                activeDropdown === "products" ? "show" : ""
              }`}
              onMouseEnter={() => handleMouseEnter("products")}
              onMouseLeave={handleMouseLeave}
            >
              <li>
                <Link to="/products/oil-gas">Oil &amp; Gas Equipment</Link>
              </li>
              <li>
                <Link to="/products/flow-control">Flow Control Product</Link>
              </li>
              <li>
                <Link to="/products/industrial">Industrial Process Equipment</Link>
              </li>
              <li>
                <Link to="/products/electrical">Electrical Products</Link>
              </li>
              <li>
                <Link to="/products/instrumentation">Instrumentation Products</Link>
              </li>
              <li>
                <Link to="/products/mechanical">Mechanical &amp; Electro-Mechanical</Link>
              </li>
              <li>
                <Link to="/products/heavy">Heavy/Construction Equipment</Link>
              </li>
              <li>
                <Link to="/products/fire">Fire Fighting Products</Link>
              </li>
              <li>
                <Link to="/products/general">General Order Supplies</Link>
              </li>
              
            </ul>
          </li>

          <li>
            <Link to="/industries">Industries Served</Link>
          </li>
          <li>
            <Link to="/quality-policy">Quality Policy</Link>
          </li>
          <li>
            <Link to="/contact">Contact Us</Link>
          </li>
          <li>
            <Link to="/profile" className="highlight">
              Company Profile
            </Link>
          </li>
        </ul>
      </nav>
    </header>
  );
};

export default Navbar;
