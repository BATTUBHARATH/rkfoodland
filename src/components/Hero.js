function HeroSection() {
  return (
    <header
      className="hero-section text-white d-flex align-items-center"
      style={{
        backgroundImage:
          "url('https://images.unsplash.com/photo-1504674900247-0877df9cc836?auto=format&fit=crop&w=1600&q=80')", // nice food spread
        backgroundSize: "cover",
        backgroundPosition: "center",
        height: "100vh",
        position: "relative",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          bottom: 0,
          backgroundColor: "rgba(0,0,0,0.55)",
        }}
      ></div>

      <div className="container text-center position-relative">
        <h1 className="display-3 fw-bold">Welcome to RK Foodland</h1>
        <p className="lead mb-4">
          Taste the world with our delicious recipes and food inspiration.
        </p>
        <a href="#recipes" className="btn btn-danger btn-lg shadow">
           Explore Recipes
        </a>
      </div>
    </header>
  );
}

export default HeroSection