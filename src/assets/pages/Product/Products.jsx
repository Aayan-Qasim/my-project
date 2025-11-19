import React from "react";
import { useParams } from "react-router-dom";

const Products = () => {
  const { category } = useParams();
  return (
    <main style={{ padding: 20 }}>
      <h1>Products {category ? `- ${category}` : ""}</h1>
      <p>Products listing will appear here.</p>
    </main>
  );
};

export default Products;
