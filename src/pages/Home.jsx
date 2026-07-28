import Navbar from "../components/Navbar";

function Home() {
  return (
    <>
      <Navbar />

      <section className="hero">
        <h1>🍽️ Discover Delicious Recipes</h1>

        <p>
          Search thousands of recipes and save your favorite meals.
        </p>

        <button>Explore Recipes</button>
      </section>

      <section className="features">

        <div className="feature-card">
          <h3>🥗 Healthy Recipes</h3>
          <p>Find healthy meals for every day.</p>
        </div>

        <div className="feature-card">
          <h3>🍕 Fast Food</h3>
          <p>Explore quick and tasty recipes.</p>
        </div>

        <div className="feature-card">
          <h3>🍰 Desserts</h3>
          <p>Enjoy delicious sweet dishes.</p>
        </div>

      </section>
    </>
  );
}

export default Home;