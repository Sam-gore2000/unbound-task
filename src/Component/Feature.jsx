import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
// import "./Feature.css";
import feature from "../assets/images/feature.png";
import img1 from "../assets/images/img1.png";
import img2 from "../assets/images/img2.png";
import img3 from "../assets/images/img3.png";
import img4 from "../assets/images/img4.png";
import line from "../assets/images/line.png";


 


function Feature() {
  return (
    <section className="feature-section py-5  text-light" style={{background:'#050b1f'}}>
      <div className="container">
        <div className="row align-items-center">
          {/* Illustration Image */}
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src={feature}
              className="img-fluid"
              style={{width:'66%'}}
            />
          </div>

          {/* Content */}
          <div className="col-lg-7">
            <img src={line} alt="" />
            <h2 className="fw-bold mb-5">
              Explore Our Professional <br /> Business Solutions
            </h2>

            <div className="row g-4">
              {/* Business Growth */}
              <div className="col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-3 text-primary fs-3">
                    <img src={img4} alt="" />
                  </div>
                  <div>
                    <h5 className="fw-semibold">Business Growth</h5>
                    <p className="small text-secondary">
                      Sed perspiciatis unde omnis natus error voluptatem
                    </p>
                  </div>
                </div>
              </div>

              {/* User Research */}
              <div className="col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-3 text-danger fs-3">
                    <img src={img3} alt="" />
                  </div>
                  <div>
                    <h5 className="fw-semibold">User Research</h5>
                    <p className="small text-secondary">
                      Sed perspiciatis unde omnis natus error voluptatem
                    </p>
                  </div>
                </div>
              </div>

              {/* Big Data Solution */}
              <div className="col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-3 text-success fs-3">
                     <img src={img2} alt="" />
                  </div>
                  <div>
                    <h5 className="fw-semibold">Big Data Solution</h5>
                    <p className="small text-secondary">
                      Sed perspiciatis unde omnis natus error voluptatem
                    </p>
                  </div>
                </div>
              </div>

              {/* Product Design */}
              <div className="col-sm-6">
                <div className="d-flex align-items-start">
                  <div className="me-3 text-info fs-3">
                     <img src={img1} alt="" />
                  </div>
                  <div>
                    <h5 className="fw-semibold">Product Design</h5>
                    <p className="small text-secondary">
                      Sed perspiciatis unde omnis natus error voluptatem
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Feature;
