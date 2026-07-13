import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import Navbar from "../Components/Navbar";
import Loading from "../Components/Loading";
import Error from "../Components/Error";

import { getRecipeById } from "../services/recipeApi";
import {
  addFavorite,
  removeFavorite,
  isFavorite,
} from "../services/favoriteService";

function RecipeDetails() {
  const { id } = useParams();

  const [recipe, setRecipe] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const [favorite, setFavorite] = useState(false);

  const loadRecipe = async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await getRecipeById(id);

      setRecipe(data);
      setFavorite(isFavorite(data.idMeal));
    } catch (err) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadRecipe();
  }, [id]);

  if (loading) return <Loading />;
  if (error) return <Error />;

  return (
    <>
      <Navbar />

      {recipe && (
        <div className="recipe-details">

          <img
            src={recipe.strMealThumb}
            alt={recipe.strMeal}
          />

          <h1>{recipe.strMeal}</h1>

          <h3>Category: {recipe.strCategory}</h3>

          <h3>Area: {recipe.strArea}</h3>

          <p>{recipe.strInstructions}</p>

<button
  onClick={() => {
    if (favorite) {
      removeFavorite(recipe.idMeal);
      setFavorite(false);
    } else {
      addFavorite(recipe);
      setFavorite(true);
    }
  }}
>
  {favorite ? "💔 Remove from Favorites" : "❤️ Add to Favorites"}
</button>          <a
            href={recipe.strYoutube}
            target="_blank"
            rel="noreferrer"
          >
            ▶ Watch on YouTube
          </a>

        </div>
      )}
    </>
  );
}

export default RecipeDetails;