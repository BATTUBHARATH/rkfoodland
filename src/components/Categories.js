import React from "react";
import { FaCoffee, FaHamburger, FaUtensils, FaIceCream, FaCookieBite, FaCocktail } from "react-icons/fa";

function Categories() {
  const categories = [
    { name: "Breakfast", icon: <FaCoffee className="text-warning fs-2" /> },
    { name: "Lunch", icon: <FaHamburger className="text-danger fs-2" /> },
    { name: "Dinner", icon: <FaUtensils className="text-primary fs-2" /> },
    { name: "Desserts", icon: <FaIceCream className="text-pink fs-2" style={{ color: "deeppink" }} /> },
    { name: "Snacks", icon: <FaCookieBite className="text-success fs-2" /> },
    { name: "Drinks", icon: <FaCocktail className="text-info fs-2" /> },
  ];

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Categories</h2>
      <div className="row g-4 justify-content-center">
        {categories.map((cat, index) => (
          <div className="col-6 col-md-4 col-lg-2" key={index}>
            <div className="card shadow-sm h-100 text-center p-3 border-0">
              <div className="mb-3">{cat.icon}</div>
              <h6 className="fw-semibold">{cat.name}</h6>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Categories