import React from "react";
import "./Introduction.css";


import { Link } from "react-router-dom";

const Introduction = () => {
  return (
    <>
      {/* === Banner Section === */}
      <section className="intro-banner">
        <div className="intro-banner-overlay">
          <h2>Introduction</h2>
          <div className="breadcrumb">
            <Link to="/">Home</Link> &nbsp;/&nbsp; <span>Introduction</span>
          </div>
        </div>
      </section>

      {/* === Main Content Section === */}
      <section className="intro-content">
        <div className="intro-container">
          {/* Left Content */}
          <div className="intro-left">
            <img src="/img/factory.jpg" alt="Factory" className="intro-image" />

            <p>
              <strong>MAKS INTERNATIONAL.</strong> by having the strategic
              alliances with the world’s renowned manufacturers/suppliers and
              stockiest, provides the comprehensive procurement services and
              fulfill the complex and package based requirements by outsourcing,
              consolidating and delivering the materials according to the
              project schedules and deadlines given by the customers. We operate
              on the philosophy that provides the value addition to all of its
              stakeholders to have continuous growth and expansion of business
              to the global market.
            </p>

            <p>
              We are engaged with the world’s renowned manufacturers, EPC
              contractors suppliers, stockiest, trading organizations. Buyers
              and end-users all enjoy the seamless services from the receipt of
              inquiries to the delivery of the goods through our highly
              professional resources and ensure the consistent supply chain
              operations to deliver the products whether its single item
              requirement or complex project/package based supplies covering
              more than 100 items.
            </p>

            <p>
              <em>
                No matter the size of your business – Our commitment to our
                clients shines through in all we do.
              </em>
            </p>

            <p>
              Whether you contact us curious about specs or technical
              information on industrial products/equipment, or with a large
              order, you can expect trustworthy and loyal service all the way.
            </p>
          </div>

          {/* Right Sidebar */}
          <aside className="intro-sidebar">
            <h3>Products</h3>
            <ul className="sidebar-list">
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

            <img
              src="/img/heavy.jpg"
              alt="Product"
              className="sidebar-image"
            />
          </aside>
        </div>
      </section>

      
    </>
  );
};

export default Introduction;
