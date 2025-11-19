import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { FaWhatsapp } from "react-icons/fa"; // ✅ Import WhatsApp icon
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./HeroSlider.css";

const HeroSlider = () => {
  const slides = ["/img/hero1.jpg", "/img/hero2.jpg", "/img/hero3.jpg"];



  return (
    <div className="hero-slider">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        autoplay={{ delay: 8000 }}
        loop
        className="swiper-container"
      >
        {slides.map((img, index) => (
          <SwiperSlide key={index}>
            <div className="slide">
              <img src={img} alt={`slide-${index}`} className="slide-img" />

              {/* dark overlay on left side */}
              <div className="left-overlay"></div>

              {/* circular badge */}
              <div className="left-badge">
                <img src="/img/logo1.png" alt="Proudly Canadian" />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>


    </div>
  );
};

export default HeroSlider;
