import { useEffect, useState } from "react";

import Navbar from "../Components/Navbar";
import SearchBar from "../Components/SearchBar";
import CategoryFilter from "../Components/CategoryFilter";
import RecipeCard from "../Components/RecipeCard";

import { searchRecipes } from "../services/recipeApi";

import Loading from "../Components/Loading";
import Error from "../Components/Error";
function Recipes() {

  const [recipes, setRecipes] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  const loadRecipes = async () => {
    try {
      setLoading(true);
      setError(false);

      const data = await searchRecipes(search);

if (category === "All") {
  setRecipes(data);
} else {
  const filtered = data.filter(
    (recipe) => recipe.strCategory === category
  );

  setRecipes(filtered);
}    } catch (err) {
      console.log(err);
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
  loadRecipes();
}, [search, category]);
    return (
  <>
    <Navbar />

    <div className="recipes-page">
      <h1>Recipes</h1>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      <CategoryFilter
  category={category}
  setCategory={setCategory}
/>

      <div className="recipe-grid">
        {loading ? (
          <Loading />
        ) : error ? (
          <Error />
        ) : recipes.length === 0 ? (
          <h2>No Recipes Found</h2>
        ) : (
          recipes.map((recipe) => (
            <RecipeCard
              key={recipe.idMeal}
              recipe={recipe}
            />
          ))
        )}
      </div>
    </div>
  </>
);
    
}

export default Recipes;