import { useState } from "react";
import { Star, ArrowLeft } from "lucide-react";

import dutiesData from "../data/dutiesData";
import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import "./Duties.css";

function Duties() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");

  const duties = dutiesData[category] || [];

  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("salmandyarFavorites")) || [];
    } catch {
      return [];
    }
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function toggleFavorite(duty) {
    let updatedFavorites;

    const isFavorite = favorites.some(
      (item) => item.id === duty.id
    );

    if (isFavorite) {
      updatedFavorites = favorites.filter(
        (item) => item.id !== duty.id
      );
    } else {
      updatedFavorites = [...favorites, { ...duty, category }];
    }

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "salmandyarFavorites",
      JSON.stringify(updatedFavorites)
    );
  }

  return (
    <div className="duties-page">

      <header className="duties-header">
        <button
          className="back-button"
          onClick={() => (window.location.href = "/home")}
          aria-label="Back to Home"
        >
          <ArrowLeft />
        </button>

        <h1>{category || "Duties"}</h1>
      </header>

      <main className="duties-content">

        {duties.length > 0 ? (
          <div className="duties-list">

            {duties.map((duty) => {
              const isFavorite = favorites.some(
                (item) => item.id === duty.id
              );

              return (
                <div className="duty-item" key={duty.id}>

                  <span className="duty-title">
                    {duty.title}
                  </span>

                  <button
                    className={`favorite-button ${
                      isFavorite ? "active" : ""
                    }`}
                    onClick={() => toggleFavorite(duty)}
                    aria-label={
                      isFavorite
                        ? "Remove from favorites"
                        : "Add to favorites"
                    }
                  >
                    <Star
                      fill={isFavorite ? "currentColor" : "none"}
                    />
                  </button>

                </div>
              );
            })}

          </div>
        ) : (
          <p className="no-duties">
            No duties found in this category.
          </p>
        )}

      </main>

      <BottomNav />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

    </div>
  );
}

export default Duties;