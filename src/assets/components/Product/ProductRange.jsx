import React from "react";
import "./ProductRange.css";

const products = [
  { title: "Oil & Gas Industry", img: "/img/oilgas.jpg" },
  { title: "Flow Control Products", img: "/img/flowcontrol.jpg" },
  { title: "Industrial Process Equipment", img: "/img/industrial.jpg" },
  { title: "Instrumentation Products", img: "/img/instrumentation.jpg" },
  { title: "Electrical Products", img: "/img/electrical.jpeg" },
  { title: "Mechanical/Electro-Mechanical", img: "/img/mechanical.jpg" },
  { title: "Heavy/Construction Equipment", img: "/img/heavy.jpg" },
  { title: "Fire Fighting Products", img: "/img/firefighting.jpg" },
];

const ProductRange = () => {
  return (
    <section className="product-range">
      <h2 className="section-title">
        <span>Product</span> Range
      </h2>
      <div className="product-grid">
        {products.map((item, index) => (
          <div className="product-card" key={index}>
            <img src={item.img} alt={item.title} className="product-img" />
            <div className="overlay">
              <h3>{item.title}</h3>
              <p className="learn">Learn More</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default ProductRange;
