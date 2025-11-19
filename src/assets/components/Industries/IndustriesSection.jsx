import React from "react";
import "./IndustriesSection.css";

export default function IndustriesSection() {
  return (
    <div className="industries-wrapper">

      {/* Top section with values */}
      <section
        className="values-section"
        style={{ backgroundImage: "url('/img/factory-bg.jpg')" }}
      >
        <div className="overlay"></div>
        <div className="values-container">
          <div className="value-item">
            <img src="/img/flexibility.png" alt="Flexibility" />
            <p>Flexibility</p>
          </div>
          <div className="value-item">
            <img src="/img/integrity.png" alt="Integrity" />
            <p>Integrity</p>
          </div>
          <div className="value-item">
            <img src="/img/honesty.png" alt="Honesty" />
            <p>Honesty</p>
          </div>
          <div className="value-item">
            <img src="/img/teamwork.png" alt="Team Work" />
            <p>Team Work</p>
          </div>
        </div>
      </section>

      {/* Bottom section: Industries We Serve */}
      <section className="industries-section">
        <div className="industries-left">
          <img src="/img/oilrig.jpg" alt="Industries" />
          <div className="industries-text">
            <h2>Industries</h2>
            <span className="highlight">We serve</span>
          </div>
        </div>

        <div className="industries-right">
          <ul>
            <li>Oil & Gas Industry</li>
            <li>Renewable Energy</li>
            <li>Telecom Sector</li>
            <li>Piping Industry</li>
            <li>Process Equipment</li>
            <li>Chemical & Fertilizer</li>
            <li>Cathodic Protection</li>
            <li>Piping Industry</li>
            <li>HVAC Systems/Products</li>
          </ul>
          <ul>
            <li>Electrical & Power</li>
            <li>Textile Industry</li>
            <li>Pigging Equipment</li>
            <li>Fencing Material</li>
            <li>Structural Steel</li>
            <li>Fire Fighting Equipment</li>
            <li>LPG Equipment & Fittings</li>
            <li>Cooling Tower/Chillers/Water Treatment Plants</li>
            <li>Heavy/Earthmoving & Construction</li>
          </ul>
        </div>
      </section>

    </div>
  );
}
