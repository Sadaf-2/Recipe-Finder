export const getFavorites = () => {
  return JSON.parse(localStorage.getItem("favorites")) || [];
};

export const addFavorite = (recipe) => {
  const favorites = getFavorites();

  const exists = favorites.find(
    (item) => item.idMeal === recipe.idMeal
  );

  if (!exists) {
    favorites.push(recipe);
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }
};

export const removeFavorite = (id) => {
  const favorites = getFavorites().filter(
    (item) => item.idMeal !== id
  );

  localStorage.setItem(
    "favorites",
    JSON.stringify(favorites)
  );
};
export const isFavorite = (id) => {
  const favorites = getFavorites();

  return favorites.some(
    (item) => item.idMeal === id
  );
};