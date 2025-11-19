import React from "react";
import "./ServiceSection.css";

export default function ServiceSection() {
  return (
    <section className="service-section">
      <div className="service-content">
        <h2>
          <span className="highlight">Expect the Same Service...</span> Big or Small
        </h2>
        <p className="intro">
          <strong>No matter the size of your business – Our commitment to our clients shines through in all we do.</strong>
        </p>
        <p className="details">
          Whether you contact us curious about specs or technical information on
          industrial products/equipment, or with a large order, you can expect
          trustworthy and loyal service all the way.
        </p>
      </div>

      {/* Image from public/img folder */}
      <div className="service-image">
        <img src="/img/factory.jpg" alt="Industrial Service" />
      </div>
    </section>
  );
}
