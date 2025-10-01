import React from "react";
import "./Fact.css";
import line from "../assets/images/line.png";
import fact1 from "../assets/images/fact1.png";
import fact2 from "../assets/images/fact2.png";
import fact3 from "../assets/images/fact3.png";



function CompanyFacts() {
  return (
    <section className="facts-section">
      <div className="container fact-section1">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-lg-6 col-md-12 facts-text">
            <div className="facts-content">
              <h2 className="facts-faded-title">FACT</h2>
              <img src={line} alt="" />
              <h1 className="facts-main-title">
                Let’s See Our Company Achievement
              </h1>
              <p className="facts-intro">
                Set out perspectives of common sets mass massive value system
                ecosystem development business future management space explore
                able socio innovate.
              </p>
            </div>
          </div>

          {/* Right Circle with Play Button */}
          <div className="col-lg-6 col-md-12 text-center facts-video">
            <div className="facts-video-circle">
              <div className="play-button">
                <i className="fa-solid fa-play"></i>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Cards */}
       <div className="facts-stats">
  <div className="stat-card tilt-card tilt-1">
    <div className="stat-icon">
      {/* <i className="fa-solid fa-shield-halved"></i> */}
      <img src={fact1} alt="" />
    </div>
    <h2 className="stat-number">150+</h2>
    <p className="stat-label">Project Completed</p>
  </div>

  <div className="stat-card tilt-card tilt-2">
    <div className="stat-icon">
      {/* <i className="fa-solid fa-star"></i> */}
      <img src={fact2} alt="" />

    </div>
    <h2 className="stat-number">250+</h2>
    <p className="stat-label">Satisfied Clients</p>
  </div>

  <div className="stat-card tilt-card tilt-3">
    <div className="stat-icon">
      {/* <i className="fa-solid fa-users"></i> */}
      <img src={fact3} alt="" />

    </div>
    <h2 className="stat-number">50+</h2>
    <p className="stat-label">Expert Teams</p>
  </div>
</div>

      </div>
    </section>
  );
}

export default CompanyFacts;
