import React from "react";
import "./Who.css";
import who from "../assets/images/who.png";
import line from "../assets/images/line.png";


function WHO() {
  return (
    <section
      className="who-section py-5 text-light"
     
    >
      <div className="container box">
        <div className="row align-items-center">
          {/* Content Left */}
          <div className="col-lg-6 mb-4 mb-lg-0 text-center text-lg-start">
            <img src={line} alt="" />
            <h2 className="fw-bold mb-4">
              We’re Awards Winning <br />
              Modern Business Solutions <br />
              Agency
            </h2>
            <p className="mb-4 text-secondary">
              Sed ut perspiciatis unde omnis iste natus error sit voluptatem
              accusantium doloremque laudantium totam rem aperiam eaque ipsa
              quae ab illo inventore veritatis architecto beatae
            </p>

            {/* Tags */}
            <div className="d-flex flex-wrap gap-2 justify-content-center justify-content-lg-start">
              <span className="badge-tag">Tech Solutions</span>
              <span className="badge-tag">IT Consulting</span>
              <span className="badge-tag">Web Solutions</span>
              <span className="badge-tag">Business Growth</span>
              <span className="badge-tag">Product Design</span>
            </div>
          </div>

          {/* Illustration Right */}
          <div className="col-lg-6 text-center">
            <img
              src={who}
              alt="Business Solutions"
              className="img-fluid who-img"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

export default WHO;
