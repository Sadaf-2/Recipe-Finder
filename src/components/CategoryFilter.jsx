function CategoryFilter({ category, setCategory }) {
  return (
    <div className="categories">

      <button onClick={() => setCategory("All")}>
        All
      </button>

      <button onClick={() => setCategory("Chicken")}>
        Chicken
      </button>

      <button onClick={() => setCategory("Seafood")}>
        Seafood
      </button>

      <button onClick={() => setCategory("Dessert")}>
        Dessert
      </button>

      <button onClick={() => setCategory("Vegetarian")}>
        Vegetarian
      </button>

    </div>
  );
}

export default CategoryFilter;