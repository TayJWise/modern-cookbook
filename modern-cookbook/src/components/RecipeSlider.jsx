import { useEffect, useRef, useState } from "react";
import recipes from "../data/recipes.json";
import RecipeCard from "./RecipeCard";

export default function RecipeSlider() {
  const sliderRef = useRef(null);
  const [items, setItems] = useState([...recipes, ...recipes]); // preload full clone

  useEffect(() => {
    const slider = sliderRef.current;
    if (!slider) return;

    const scrollSpeed = 1.2; // px per frame
    let frame;

    function scroll() {
      slider.scrollLeft += scrollSpeed;

      const firstCard = slider.firstElementChild;
      if (firstCard && firstCard.getBoundingClientRect().right < 0) {
        // move it to the end
        slider.appendChild(firstCard);
        // adjust scrollLeft so it doesn’t visually jump
        slider.scrollLeft -= firstCard.offsetWidth + parseFloat(getComputedStyle(slider).gap || 0);
      }

      frame = requestAnimationFrame(scroll);
    }

    frame = requestAnimationFrame(scroll);

    // pause on hover, resume on leave
    slider.addEventListener("mouseenter", () => cancelAnimationFrame(frame));
    slider.addEventListener("mouseleave", () => (frame = requestAnimationFrame(scroll)));

    return () => cancelAnimationFrame(frame);
  }, []);

  return (
    <section className="slider-section">
      <h2>All Recipes</h2>
      <div className="slider-wrapper" ref={sliderRef}>
        {items.map((r, i) => (
          <div className="slider-item" key={`${r.slug}-${i}`}>
            <RecipeCard recipe={r} />
          </div>
        ))}
      </div>
    </section>
  );
}
