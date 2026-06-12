import React, { useEffect, useState } from "react";
import axios from "axios";

const App = () => {
  const [search, setSearch] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [selectedRecipe, setSelectedRecipe] = useState(null);

  useEffect(() => {
    const fetchRecipe = async () => {
      try {
        const response = await axios.get("https://dummyjson.com/recipes");
        setRecipes(response.data.recipes);
      } catch (err) {
        console.log(err);
      }
    };

    fetchRecipe();
  }, []);

  // Search Filter
  const
    filteredRecipes = search.trim() ?
      recipes.filter((recipe) => recipe.name.toLowerCase().includes(search.toLowerCase())
        || recipe.cuisine.toLowerCase().includes(search.toLowerCase())) : recipes;
  return (
    <>
      <div className="container py-4">
        <h1 className="text-center mb-4">🍴  Ajay Recipe Gallery</h1>

        <p>Please Select Cuisine</p>

        <input
          type="text"
          className="form-control mb-4"
          placeholder="Search by recipe name or cuisine..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="row">
          {filteredRecipes.map((recipe) => (
            <div className="col-md-4 mb-4" key={recipe.id}>
              <div className="card h-100 shadow-sm">
                <img
                  src={recipe.image}
                  className="card-img-top"
                  alt={recipe.name}
                  style={{ height: "250px", objectFit: "cover" }}
                />

                <div className="card-body">
                  <h5 className="card-title">{recipe.name}</h5>

                  <p>
                    <strong>Cuisine:</strong> {recipe.cuisine}
                  </p>

                  <p>
                    <strong>Difficulty:</strong> {recipe.difficulty}
                  </p>

                  <p>
                    <strong>Rating:</strong> ⭐ {recipe.rating}
                  </p>

                  <p>
                    <strong>Calories:</strong>{" "}
                    {recipe.caloriesPerServing}
                  </p>
                </div>

                <divo
                
                  className="card-footer"
                  data-bs-toggle="modal"
                  data-bs-target="#recipeModal"
                  onClick={() => setSelectedRecipe(recipe)}
                >
                  <button className="btn btn-primary w-100">
                    View Recipe
                  </button>
                </divo>
              </div>
            </div>
          ))}
        </div>

        {/* Modal */}
        <div
          className="modal fade"
          id="recipeModal"
          tabIndex="-1"
          aria-hidden="true"
        >
          <div className="modal-dialog modal-lg modal-dialog-scrollable">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">
                  {selectedRecipe?.name}
                </h5>

                <button
                  type="button"
                  className="btn-close"
                  data-bs-dismiss="modal"
                ></button>
              </div>

              <div className="modal-body">
                <img
                  src={selectedRecipe?.image}
                  alt={selectedRecipe?.name}
                  className="img-fluid rounded mb-3"
                />

                <p>
                  <strong>Cuisine:</strong>{" "}
                  {selectedRecipe?.cuisine}
                </p>

                <p>
                  <strong>Difficulty:</strong>{" "}
                  {selectedRecipe?.difficulty}
                </p>

                <p>
                  <strong>Prep Time:</strong>{" "}
                  {selectedRecipe?.prepTimeMinutes} min
                </p>

                <p>
                  <strong>Cook Time:</strong>{" "}
                  {selectedRecipe?.cookTimeMinutes} min
                </p>

                <p>
                  <strong>Rating:</strong> ⭐{" "}
                  {selectedRecipe?.rating}
                </p>

                <p>
                  <strong>Calories:</strong>{" "}
                  {selectedRecipe?.caloriesPerServing}
                </p>

                <h5 className="mt-4">Ingredients</h5>

                <ul>
                  {selectedRecipe?.ingredients?.map((item, index) => (
                    <li key={index}>{item}</li>
                  ))}
                </ul>

                <h5 className="mt-4">Instructions</h5>

                <ol>
                  {selectedRecipe?.instructions?.map((step, index) => (
                    <li key={index}>{step}</li>
                  ))}
                </ol>
              </div>

              <div className="modal-footer">
                <button
                  className="btn btn-secondary"
                  data-bs-dismiss="modal"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div
          className="mt-5 text-center bg-dark text-white p-4"
        >
          © 2026 Ajay Prajapati
        </div>
      </div>
    </>
  );
};

export default App;