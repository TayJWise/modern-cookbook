import { motion } from "framer-motion";
import { Link } from "react-router-dom";

export default function RecipeCard({ recipe }) {
  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      className="recipe-card"
    >
      <Link to={`/recipe/${recipe.slug}`}>
        <img src={recipe.image} alt={recipe.title} />
        <h3>{recipe.title}</h3>
        <p>{recipe.desc}</p>
      </Link>
    </motion.div>
  );
}
