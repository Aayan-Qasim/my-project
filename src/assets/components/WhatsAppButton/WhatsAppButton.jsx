import React from "react";
import { FaWhatsapp } from "react-icons/fa";
import "./WhatsAppButton.css";

const WhatsAppButton = () => {
  const openWhatsApp = () => {
    window.open("https://wa.me/923009899729", "_blank");
  };

  return (
    <div className="whatsapp-container">
      <button className="whatsapp-btn" onClick={openWhatsApp}>
        <FaWhatsapp className="whatsapp-icon" />
      </button>
    </div>
  );
};

export default WhatsAppButton;
