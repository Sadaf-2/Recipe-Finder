import axios from "axios";

const BASE_URL = "https://www.themealdb.com/api/json/v1/1";

export const searchRecipes = async (search) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/search.php?s=${search}`
    );

    return response.data.meals || [];
  } catch (error) {
    console.log(error);
    return [];
  }
};

export const getRecipeById = async (id) => {
  try {
    const response = await axios.get(
      `${BASE_URL}/lookup.php?i=${id}`
    );

    return response.data.meals[0];
  } catch (error) {
    console.log(error);
    return null;
  }
};