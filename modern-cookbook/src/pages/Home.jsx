import recipes from "../data/recipes.json";
import RecipeCard from "../components/RecipeCard";
import RecipeSlider from "../components/RecipeSlider";

export default function Home({ selectedTag }) {
  // Filter recipes by season instead of tag
  const filtered =
    selectedTag === "All"
      ? recipes
      : recipes.filter(
          (r) =>
            (r.season || r.category || "")
              .toLowerCase() === selectedTag.toLowerCase()
        );

  return (
    <div className="home">
      <h1>
        {selectedTag === "All"
          ? "Featured Recipes"
          : `${selectedTag} Recipes`}
      </h1>

      <p className="intro">
        {selectedTag === "All"
          ? "Welcome to my little kitchen corner. Here’s a collection of meals that are cozy, simple, and full of flavor."
          : `Here are all my ${selectedTag.toLowerCase()}-inspired recipes 🍂`}
      </p>

      <div className="grid">
        {filtered.length > 0 ? (
          filtered.map((r) => <RecipeCard key={r.slug} recipe={r} />)
        ) : (
          <p>No recipes found for this season.</p>
        )}
      </div>

      {selectedTag === "All" && (
        <>
          <hr className="section-divider" />
          <section className="quote-banner">
            <p>“Perfect for lazy college students still learning how to cook!”</p>
          </section>

          <hr className="section-divider" />
          <RecipeSlider />
        </>
      )}
    </div>
  );
}
