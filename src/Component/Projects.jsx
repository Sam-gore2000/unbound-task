import React, { useState } from "react";
import "./Projects.css";
import line from "../assets/images/line.png";
// import pro1 from "../assets/images/pro1.png";
// import pro2 from "../assets/images/pro2.png";
// import pro3 from "../assets/images/pro3.png";



function Projects() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const projects = [
    {
      id: 1,
      title: "Business Website Redesign",
      category: "Web Development",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&h=400&fit=crop",
      description: "Complete redesign of corporate website with modern UI/UX"
    },
    {
      id: 2,
      title: "Mobile Banking App",
      category: "App Development",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Secure mobile banking application with advanced features"
    },
    {
      id: 3,
      title: "E-commerce Platform",
      category: "E-commerce",
      image: "https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=600&h=400&fit=crop",
      description: "Full-stack e-commerce solution with payment integration"
    },
    {
      id: 4,
      title: "Brand Identity Design",
      category: "Branding",
      image: "https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&h=400&fit=crop",
      description: "Complete brand identity package for startup company"
    },
    {
      id: 5,
      title: "Data Analytics Dashboard",
      category: "Data Science",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=600&h=400&fit=crop",
      description: "Interactive dashboard for business intelligence"
    },
    {
      id: 6,
      title: "Social Media Campaign",
      category: "Marketing",
      image: "https://images.unsplash.com/photo-1611605698335-8b1569810432?w=600&h=400&fit=crop",
      description: "360-degree social media marketing campaign"
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % Math.ceil(projects.length / 3));
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + Math.ceil(projects.length / 3)) % Math.ceil(projects.length / 3));
  };

  const goToSlide = (index) => {
    setCurrentSlide(index);
  };

  const visibleProjects = projects.slice(currentSlide * 3, currentSlide * 3 + 3);

  return (
    <section className="projects-section">
      <div className="container">
        {/* Section Header */}
        <div className="section-header">
          <img src={line} alt="" />
          <h2 className="section-subtitle">Checkout our Recently</h2>
          <h1 className="section-title">Completed Projects</h1>
        </div>

        {/* Projects Grid */}
        <div className="projects-container">
          <div className="projects-grid">
            {visibleProjects.map((project) => (
              <div key={project.id} className="project-card">
                <div className="project-image-container">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="project-image"
                  />
                  <div className="project-overlay">
                    <div className="overlay-content">
                      <span className="project-category-badge">{project.category}</span>
                      <h3 className="project-title-overlay">{project.title}</h3>
                      <p className="project-description-overlay">{project.description}</p>
                      <button className="view-project-button">
                        View Project
                        <i className="fas fa-arrow-right"></i>
                      </button>
                    </div>
                  </div>
                </div>
                <div className="project-content">
                  <span className="project-category">{project.category}</span>
                  <h3 className="project-title">{project.title}</h3>
                  <p className="project-description">{project.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Slider Controls */}
          <div className="slider-controls">
            <button className="slider-nav-btn prev-btn" onClick={prevSlide}>
              <i className="fas fa-chevron-left"></i>
            </button>
            
            <div className="slider-indicators">
              {Array.from({ length: Math.ceil(projects.length / 3) }).map((_, index) => (
                <button
                  key={index}
                  className={`slider-indicator ${index === currentSlide ? 'active' : ''}`}
                  onClick={() => goToSlide(index)}
                />
              ))}
            </div>
            
            <button className="slider-nav-btn next-btn" onClick={nextSlide}>
              <i className="fas fa-chevron-right"></i>
            </button>
          </div>
        </div>

        {/* View All Button */}
        <div className="view-all-container">
          <button className="view-all-projects-btn">
            View All Projects
            <i className="fas fa-arrow-right"></i>
          </button>
        </div>
      </div>
      
    </section>
  );
}

export default Projects;