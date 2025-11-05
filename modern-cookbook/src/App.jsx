import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RecipePage from "./pages/RecipePage";

export default function App() {
  const [selectedTag, setSelectedTag] = useState("All");

  return (
    <>
      <Navbar onSelectTag={setSelectedTag} />
      <Routes>
        <Route path="/" element={<Home selectedTag={selectedTag} onSelectTag={setSelectedTag} />} />
        <Route path="/recipe/:slug" element={<RecipePage />} />
      </Routes>
    </>
  );
}
