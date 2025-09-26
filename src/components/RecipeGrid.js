import React from "react";

function RecipeGrid() {
  const recipes = [
    { 
      title: "Pancakes", 
      img: "https://media.istockphoto.com/id/1447114659/photo/celebrating-pancake-day-american-homemade-breakfast-banana-gluten-free-pancakes-with-nuts-and.jpg?s=612x612&w=0&k=20&c=4an2MdGJwvG0qRs5rcjqOX-ZV1DLFAZjAls6nzVi-ek=" 
    },
    { 
      title: "Butter Chicken Curry", 
      img: "https://media.istockphoto.com/id/1373284422/photo/indian-creamy-butter-chicken-curry-with-paratha-bread-served-in-copper-bowl.jpg?s=612x612&w=0&k=20&c=IWAazmZISM4sOqLyaJRko6AOB0DEt1SmakSdQLN382Y=" 
    },
    { 
      title: "Fluffy Pancakes", 
      img: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?auto=format&fit=crop&w=600&q=80" 
    },
    { 
      title: "Healthy Salad Bowl", 
      img: "https://media.istockphoto.com/id/1084423556/photo/vegetarian-lentil-salad-with-fried-cheese-greens-and-fresh-vegeables.jpg?s=612x612&w=0&k=20&c=L6HCRDmubsI8fuhcRLICtv5jDZHrAqreWXQSHj9JzX4=" 
    },
    { 
      title: "Chocolate Cake", 
      img: "https://media.istockphoto.com/id/1410957396/photo/image-of-unrecognisable-person-using-spoon-to-cut-into-stack-of-homemade-chocolate-waffle.jpg?s=612x612&w=0&k=20&c=c6jx0APiIUoKNerdokts6N5YlX3AGtDfiIJtysthk5c=" 
    },
    { 
      title: "Fruit Smoothie", 
      img: "https://media.istockphoto.com/id/1130992735/photo/organic-fruit-smoothies.jpg?s=612x612&w=0&k=20&c=dd0iYMvU5FPIPFgdPAUh2vQVspJVp1vDoGUM7bKBgCI=" 
    },
        { 
      title: "chicken wing", 
      img: "https://media.istockphoto.com/id/2182078545/photo/close-up-of-a-plate-with-crispy-fried-chicken-wings-golden-french-fries-and-a-garnish-of.jpg?s=612x612&w=0&k=20&c=hFnXhjEsvvTZMMQJZBk1jfs5HTERAglfvhbE1_gI4tE=" 
    },
  ];

  return (
    <div className="container py-5">
      <h2 className="fw-bold mb-4 text-center">Featured Recipes</h2>
      <div className="row g-4">
        {recipes.map((recipe, index) => (
          <div className="col-12 col-sm-6 col-lg-4" key={index}>
            <div className="card shadow-sm h-100">
              <img
                src={recipe.img}
                className="card-img-top"
                alt={recipe.title}
              />
              <div className="card-body">
                <h5 className="card-title">{recipe.title}</h5>
                <button className="btn btn-outline-danger btn-sm">View Recipe</button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default RecipeGrid