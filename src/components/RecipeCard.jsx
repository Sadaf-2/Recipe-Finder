import { Link } from "react-router-dom";

function RecipeCard({ recipe, onDelete }) {

  return (
    <div className="recipe-card">

      <img 
        src={recipe.strMealThumb} 
        alt={recipe.strMeal}
      />

      <h3>{recipe.strMeal}</h3>

      <p>Category: {recipe.strCategory}</p>


      <Link to={`/recipe/${recipe.idMeal}`}>
        View Recipe
      </Link>


      {onDelete && (
        <button onClick={() => onDelete(recipe.idMeal)}>
          Delete
        </button>
      )}

    </div>
  );
}

export default RecipeCard;