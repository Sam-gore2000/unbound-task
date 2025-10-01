import React from "react";
// import "bootstrap/dist/css/bootstrap.min.css";
import "./Partners.css"; // custom styles

const Partners = () => {
  return (
    <section className="partners-section text-white py-5">
      <div className="container">
        <div className="row align-items-center">
          {/* Left Content */}
          <div className="col-md-6">
            <h1 className="brand-title">BRAND</h1>
            <h2 className="fw-bold">
              We’ve More Then <span className="highlight">254+</span> <br /> Global Partners
            </h2>
          </div>

          {/* Right Content */}
          <div className="col-md-6">
            <p className="text-light">
              Sed ut perspiciatis unde omnis natus error voluptatem
              doloremque laudantium, totam rem aperiam, eaque ipsa quae
              ab illo inventore veritatis quasi architecto beatae vitae.
            </p>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-4 border-light" />

        {/* Logos Row */}
        <div className="d-flex justify-content-between align-items-center flex-wrap">
          <button className="btn btn-outline-light rounded-circle me-3">
            &#8592;
          </button>

          <img src="https://upload.wikimedia.org/wikipedia/commons/thumb/1/1f/M%C3%B6venpick_Logo.svg/2560px-M%C3%B6venpick_Logo.svg.png" alt="Movenpick" className="partner-logo" />
          <img src="https://dummyimage.com/100x50/fff/000.png&text=Raz+Amwal" alt="Raz Amwal" className="partner-logo" />
          <img src="https://dummyimage.com/100x50/fff/000.png&text=ROSEGAL" alt="RoseGal" className="partner-logo" />
          <img src="https://dummyimage.com/100x50/fff/000.png&text=EYAB" alt="EYAB" className="partner-logo" />
          <img src="https://dummyimage.com/120x50/fff/000.png&text=Health+Insurance" alt="Health Insurance" className="partner-logo" />

          <button className="btn btn-outline-light rounded-circle ms-3">
            &#8594;
          </button>
        </div>
      </div>
    </section>
  );
};

export default Partners;
