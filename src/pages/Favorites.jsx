import { useState, useEffect } from "react";
import Navbar from "../components/Navbar";
import RecipeCard from "../components/RecipeCard";
import { getFavorites, removeFavorite } from "../services/favoriteService";


function Favorites() {

  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    setFavorites(getFavorites());
  }, []);


  const handleDelete = (id) => {
    removeFavorite(id);
    setFavorites(getFavorites());
  };


  return (
    <>
      <Navbar />

      <div className="recipes-page">

        <h1>My Favorites ❤️</h1>

        <div className="recipe-grid">

          {favorites.length === 0 ? (
            <h2>No Favorites Yet</h2>
          ) : (

            favorites.map((recipe) => (

              <RecipeCard
                key={recipe.idMeal}
                recipe={recipe}
                onDelete={handleDelete}
              />

            ))

          )}

        </div>

      </div>
    </>
  );
}


export default Favorites;