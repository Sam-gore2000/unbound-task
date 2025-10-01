import React, { useState } from "react";
import "./Seo.css";
import seo from "../assets/images/seo.png"; 
import line from "../assets/images/line.png";


function SeoSection() {
  const [activeIndex, setActiveIndex] = useState(null);

  const faqs = [
    {
      question: "My SEO Growth Business Strategy ?",
      answer:
        "Our SEO growth strategy is tailored to boost visibility, improve ranking, and generate high-quality leads for your business.",
    },
    {
      question: "How We Help Your Projects ?",
      answer:
        "We provide end-to-end SEO services including keyword research, content optimization, link building, and analytics reporting.",
    },
    {
      question: "Why My SEO Growth Business Strategy ?",
      answer:
        "Because it ensures long-term sustainable growth, improved brand awareness, and increased conversions for your business.",
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };

  return (
    <section className="seo-section">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-6">
            <div className="seo-content">
              <img src={line} alt="" />
              <h2 className="seo-faded-title">SEO</h2>
              <h1 className="seo-main-title">
                Manage Business SEO Optimization Easily
              </h1>
              <p className="seo-intro">
                Quick and smart business SEO optimization that helps to
                increase website traffic with better customer engagement.
              </p>

              <div className="faq">
                {faqs.map((item, index) => (
                  <div key={index} className="faq-item">
                    <button
                      className="faq-question"
                      onClick={() => toggleFAQ(index)}
                    >
                      {item.question}
                      <span className="faq-icon">
                        {activeIndex === index ? "−" : "+"}
                      </span>
                    </button>
                    {activeIndex === index && (
                      <div className="faq-answer">{item.answer}</div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Illustration */}
          <div className="col-lg-6 text-center">
            <div className="seo-illustration">
              <img
                src={seo}
                alt="SEO Illustration"
                className="seo-image"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default SeoSection;
