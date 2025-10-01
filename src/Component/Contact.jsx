import React from "react";
import "./Contact.css";
import contact from "../assets/images/contact.png";


function ContactSection() {
  return (
    <section className="contact-section">
      <div className="contact-container">
        {/* Left Illustration Area */}
        <div className="contact-image">
          {/* Replace src with your actual image */}
          <img src={contact} alt="Illustration" />
        </div>

        {/* Right Form Area */}
        <div className="contact-form-container">
          <h2 className="contact-heading">
            Ready to Work Together <br /> In News Projects ?
          </h2>

          <form className="contact-form">
            <input
              type="text"
              placeholder="Your Name*"
              className="contact-input"
            />
            <input
              type="email"
              placeholder="Your Email*"
              className="contact-input"
            />
            <textarea
              placeholder="Your Message*"
              className="contact-textarea"
            ></textarea>
            <button type="submit" className="contact-button">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
