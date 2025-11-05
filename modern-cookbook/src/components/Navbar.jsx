import { useState } from "react";
import { Link } from "react-router-dom";

export default function Navbar({ onSelectTag }) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const handleTagClick = (tag) => {
    onSelectTag(tag);
    setSidebarOpen(false);
  };

  return (
    <>
      <nav>
        <div className="navbar-content">
          <Link to="/" className="logo">
            Taylor's Cookbook
          </Link>

          <span
            className="menu-trigger"
            onClick={() => setSidebarOpen(true)}
          >
            Browse Recipes ☰
          </span>
        </div>
      </nav>

      {/* Sidebar overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? "show" : ""}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar panel */}
      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <button className="close-btn" onClick={() => setSidebarOpen(false)}>
          ×
        </button>
        <h2>Browse Recipes</h2>
        <a onClick={() => handleTagClick("Fall")}>Fall</a>
        <a onClick={() => handleTagClick("Winter")}>Winter</a>
        <a onClick={() => handleTagClick("Spring")}>Spring</a>
        <a onClick={() => handleTagClick("Summer")}>Summer</a>
        <hr />
        <a onClick={() => handleTagClick("All")}>All Recipes</a>
        <a onClick={() => handleTagClick("Favorites")}>Favorites</a>
      </aside>
    </>
  );
}
