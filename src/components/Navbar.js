import React from "react";
import { FaFacebook, FaInstagram } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white shadow-sm sticky-top">
      <div className="container">
        <a className="navbar-brand fw-bold fs-3" href="#">
          rkfoodland
        </a>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav mx-auto mb-2 mb-lg-0 fw-medium">
            <li className="nav-item">
              <a className="nav-link active" href="#">
                Home
              </a>
            </li>
            <li className="nav-item"><a className="nav-link" href="#">Recipes</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Blog</a></li>
            <li className="nav-item"><a className="nav-link" href="#">Contact</a></li>
            <li className="nav-item"><a className="nav-link" href="#">About Us</a></li>
          </ul>

          <div className="d-flex gap-3 fs-5 text-secondary">
            <a href="https://www.facebook.com/" className="text-dark"><FaFacebook /></a>
            <a href="https://www.instagram.com/" className="text-dark"><FaInstagram /></a>
          </div>
        </div>
      </div>
    </nav>
  );
}
export default Navbar;