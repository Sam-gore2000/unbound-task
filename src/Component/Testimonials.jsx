import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";
import "./Testimonials.css";

import test from "../assets/images/test.png";
import slider from "../assets/images/slider.png";

function Testimonials() {
  const testimonials = [
    {
      name: "Richard S. Brooks",
      role: "CEO & Founder",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    },
    {
      name: "Gars G. Bernhardt",
      role: "CEO & Founder",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    },
    {
      name: "Lisa K. Stewart",
      role: "Marketing Head",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    },
    {
      name: "Michael J. Scott",
      role: "Product Manager",
      text: "Sed ut perspiciatis unde natus error sit voluptatem accusantium laudant totames aperiam eaque abillo beatae vitae",
    },
  ];

  return (
    <section className="testimonials-section">
      <div
        className="container"
        style={{
          backgroundImage: `url(${slider})`,
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      >
        <h2 className="testimonials-faded-title">SAY'S</h2>

        <h1 className="testimonials-title">
          People’s Say About Our <br /> Support & Services
        </h1>

        <Swiper
          modules={[Pagination]}
          pagination={{ clickable: true }}
          spaceBetween={30}
          loop={true}
          className="testimonials-slider"
          breakpoints={{
            0: {
              slidesPerView: 1,
            },
            768: {
              slidesPerView: 2,
            },
          }}
        >
          {testimonials.map((item, index) => (
            <SwiperSlide key={index}>
              <div className="testimonial-card">
                <span className="quote-icon">“</span>
                <p className="testimonial-text">{item.text}</p>

                <div
                  className="testimonial-footer"
                  style={{ display: "flex", justifyContent: "space-between" }}
                >
                  <div>
                    <h4 className="testimonial-name">{item.name}</h4>
                    <p className="testimonial-role">{item.role}</p>
                  </div>
                  <img
                    src={test}
                    alt="testimonial icon"
                    className="testimonial-img"
                  />
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>
      </div>
    </section>
  );
}

export default Testimonials;
