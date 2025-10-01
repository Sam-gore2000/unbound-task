import React from "react";
import "./HeroSection.css";
import rocketImg from "../../assets/images/rocket-man.png";
import line from "../../assets/images/line.png"; 


function HeroSection() {
  return (
    <div className="container-fluid hero-container">
      <section className="hero-section">
        <div className="container">
          <div className="row align-items-center">
            {/* Left Content */}
            <div className="col-lg-6 col-md-12 hero-content">
              <div className="hero-text">
                <h1 className="hero-title">
                  We Provide
                  <span className="highlight"> Smart Business<br/>Solutions</span>
                </h1>
                <p className="hero-subtitle">
                  Grow your Business With Us Best Business Solutions
                </p>
                <div className="hero-divider"></div>
              </div>
            </div>

            {/* Right Image */}
            <div className="col-lg-6 col-md-12">
              <div className="hero-image-wrapper">
                <img src={rocketImg} alt="Business Solutions" className="hero-img img-fluid" />
              </div>
            </div>
          </div>

          {/* Stats Section */}
          <div className="row stats-section align-items-center">
            <div className="col-lg-6 col-md-6">
              <div className="stats-content">
                <img src={line} alt="" />
                <h2 className="stats-title">
                  We've More Then <span className="stats-highlight">254+ </span> Global Partners
                </h2>
                {/* <h3 className="stats-subtitle"></h3> */}
              </div>
            </div>
            <div className="col-lg-6 col-md-6">
              <div className="stats-description">
                <p>
                  Set a prerequisite route on the next one: obligations matters 
                  determined to determine, follow and spend no capital part over 
                  all of the numbers without quota and basic balance value
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HeroSection;