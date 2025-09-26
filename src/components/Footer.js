import React from "react";
import { FaFacebook, FaTwitter, FaInstagram } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-dark text-light py-5 mt-5">
      <div className="container text-center">
        <h3 className="fw-bold">rkfoodland</h3>
        <p className="text-muted">Your daily dose of delicious recipes.</p>
        <div className="d-flex justify-content-center gap-4 fs-4 my-3">
          <a href="https://www.facebook.com/" className="text-light"><FaFacebook /></a>
          <a href="https://www.instagram.com/" className="text-light"><FaInstagram /></a>
        </div>
        <p className="text-muted small mb-0">&copy; 2025 Foodieland. All rights reserved.</p>
      </div>
    </footer>
  );
}
export default Footer;