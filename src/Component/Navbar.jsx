import React from 'react'
import './Navbar.css'
import logo from '../assets/images/logo.png'

function Navbar() {
  return (
    <div className='container-fluid navbar-container'>
      <div className="container" >
       <nav className="navbar navbar-expand-lg navbar-dark custom-navbar  fixed-top">
          {/* Logo/Brand */}
          <a className="navbar-brand ml-5" href="#">
          <img src={logo} alt="" width={100} />
          </a>
          
          {/* Mobile Toggle Button - Fixed with proper Bootstrap 5 attributes */}
          <button 
            className="navbar-toggler" 
            type="button" 
            data-bs-toggle="collapse" 
            data-bs-target="#navbarNavDropdown" 
            aria-controls="navbarNavDropdown" 
            aria-expanded="false" 
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>
          
          {/* Navigation Items */}
          <div className="collapse navbar-collapse" id="navbarNavDropdown">
            <ul className="navbar-nav ms-auto">
              {/* Home Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="homeDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Home
                </a>
                <ul className="dropdown-menu" aria-labelledby="homeDropdown">
                  <li><a className="dropdown-item" href="#">Home 1</a></li>
                  <li><a className="dropdown-item" href="#">Home 2</a></li>
                  <li><a className="dropdown-item" href="#">Home 3</a></li>
                </ul>
              </li>
              
              {/* Clients Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="clientsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Clients
                </a>
                <ul className="dropdown-menu" aria-labelledby="clientsDropdown">
                  <li><a className="dropdown-item" href="#">Our Clients</a></li>
                  <li><a className="dropdown-item" href="#">Testimonials</a></li>
                  <li><a className="dropdown-item" href="#">Case Studies</a></li>
                </ul>
              </li>
              
              {/* Services Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="servicesDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Services
                </a>
                <ul className="dropdown-menu" aria-labelledby="servicesDropdown">
                  <li><a className="dropdown-item" href="#">Web Development</a></li>
                  <li><a className="dropdown-item" href="#">Mobile Apps</a></li>
                  <li><a className="dropdown-item" href="#">Cloud Solutions</a></li>
                  <li><a className="dropdown-item" href="#">IT Consulting</a></li>
                </ul>
              </li>
              
              {/* Projects Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="projectsDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  Projects
                </a>
                <ul className="dropdown-menu" aria-labelledby="projectsDropdown">
                  <li><a className="dropdown-item" href="#">Portfolio</a></li>
                  <li><a className="dropdown-item" href="#">Recent Work</a></li>
                  <li><a className="dropdown-item" href="#">Success Stories</a></li>
                </ul>
              </li>
              
              {/* About Dropdown */}
              <li className="nav-item dropdown">
                <a className="nav-link dropdown-toggle" href="#" id="aboutDropdown" role="button" data-bs-toggle="dropdown" aria-expanded="false">
                  About
                </a>
                <ul className="dropdown-menu" aria-labelledby="aboutDropdown">
                  <li><a className="dropdown-item" href="#">Our Story</a></li>
                  <li><a className="dropdown-item" href="#">Team</a></li>
                  <li><a className="dropdown-item" href="#">Careers</a></li>
                </ul>
              </li>
              
              {/* Contact Link - No Dropdown */}
              <li className="nav-item">
                <a className="nav-link" href="#">Contact</a>
              </li>
            </ul>
          </div>
        </nav>
      </div>
    </div>
  )
}

export default Navbar