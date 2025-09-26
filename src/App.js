import React from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import RecipeGrid from "./components/RecipeGrid";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Navbar />
      <Hero />
      <Categories />
      <RecipeGrid />
      <Footer />
    </>
  );
}

export default App;
