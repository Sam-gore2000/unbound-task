import React from "react";
import "./Services.css";
import service from "../assets/images/service.png";
import service1 from "../assets/images/service1.png";
import service2 from "../assets/images/service2.png";
import service3 from "../assets/images/service3.png";
import service4 from "../assets/images/service4.png";
import service5 from "../assets/images/service5.png";
import line from "../assets/images/line.png";


function Services() {
  // Service cards data array
  const servicesData = [
    {
      id: 1,
      title: "Graphics Design",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: service1,
      color: "bg-danger",
    },
    {
      id: 2,
      title: "Ideation & Evaluation",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: service2,
      color: "bg-warning",
    },
    {
      id: 3,
      title: "Brand Identity",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: service3,
      color: "bg-success",
    },
    {
      id: 4,
      title: "Customer Service",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: service4,
      color: "bg-primary",
    },
    {
      id: 5,
      title: "Web Strategy",
      desc: "Sed perspiciatis unde omnis natus error voluptatem",
      icon: service5,
      color: "bg-info",
    },
  ];

  return (
    <section className="services-section py-5  text-light">
      <div className="container">
        {/* Heading */}
        <div className="text-center mb-5">
          <img src={line} alt="" />
          <h2 className="fw-bold">
            Great Features To Do Your Business <br />
            Growth & Development
          </h2>
        </div>

        <div className="row align-items-center">
          {/* Left Illustration */}
          <div className="col-lg-5 text-center mb-4 mb-lg-0">
            <img
              src={service}
              alt="Business Growth"
              className="img-fluid"
              style={{ maxWidth: "350px" }}
            />
          </div>

          {/* Right: Service Cards */}
          <div className="col-lg-7 main">
            <div className="d-flex flex-column gap-3">
              {servicesData.map((srv) => (
                <div
                  key={srv.id}
                  className="service-card d-flex align-items-center justify-content-between"
                 >
                  <div className="d-flex align-items-center gap-3">
                    <span className={`service-icon ${srv.color}`}style={{margin:'0 20px'}} >
                      <img src={srv.icon} alt={srv.title} />
                    </span>
                    <div>
                      <h6 className="mb-1 fw-semibold">{srv.title}</h6>
                      <p className="small text-secondary mb-0">{srv.desc}</p>
                    </div>
                  </div>
                  <i className="fas fa-arrow-right text-secondary"></i>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Services;
