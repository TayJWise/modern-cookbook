import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import recipes from "../data/recipes.json";

export default function RecipePage() {
  const { slug } = useParams();
  const navigate = useNavigate();

  const recipe = recipes.find((r) => r.slug === slug);

  if (!recipe) {
    return <h2>Recipe not found</h2>;
  }

  return (
    <div className="recipe-page">
      <button className="back-btn" onClick={() => navigate(-1)}>
        ← Back to Recipes
      </button>

      <h1 className="recipe-title">{recipe.title}</h1>
      <div className="recipe-banner">
        <span className="tag">{recipe.season || "All-Year"}</span>
        <span>Cook Time: {recipe.cookTime}</span>
        <span>Serves: {recipe.servings}</span>
      </div> 
      <img
  src={`${import.meta.env.BASE_URL}${recipe.image}`}
  alt={recipe.title}
  className="recipe-image"
/>


      <p className="recipe-desc">{recipe.desc}</p>

      <div className="recipe-parchment">
        <div className="parchment-section">
          <h2>Ingredients</h2>
          <ul>
            {recipe.ingredients.map((item, index) => (
              <li key={index}>{item}</li>
            ))}
          </ul>
        </div>

        <div className="parchment-section">
          <h2>Instructions</h2>
          <ol>
            {recipe.instructions.map((step, index) => (
              <li key={index}>{step}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
