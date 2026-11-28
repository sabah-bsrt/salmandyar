import { useState } from "react";
import { Star, ArrowLeft } from "lucide-react";

import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import "./Favorites.css";

function Favorites() {
  const [favorites, setFavorites] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("salmandyarFavorites")
      ) || [];
    } catch {
      return [];
    }
  });

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function removeFavorite(dutyId) {
    const updatedFavorites = favorites.filter(
      (item) => item.id !== dutyId
    );

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "salmandyarFavorites",
      JSON.stringify(updatedFavorites)
    );
  }

  return (
    <div className="favorites-page">

      <header className="favorites-header">
        <button
          className="back-button"
          onClick={() => (window.location.href = "/home")}
          aria-label="Back to Home"
        >
          <ArrowLeft />
        </button>

        <h1>My Favorites</h1>
      </header>

      <main className="favorites-content">

        {favorites.length > 0 ? (
          <div className="duties-list">

            {favorites.map((duty) => (
              <div className="duty-item" key={duty.id}>

                <div className="favorite-duty-info">
                  <span className="duty-title">
                    {duty.title}
                  </span>

                  <small>{duty.category}</small>
                </div>

                <button
                  className="favorite-button active"
                  onClick={() => removeFavorite(duty.id)}
                  aria-label="Remove from favorites"
                >
                  <Star fill="currentColor" />
                </button>

              </div>
            ))}

          </div>
        ) : (
          <p className="no-duties">
            You haven't added any favorite duties yet.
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

export default Favorites;