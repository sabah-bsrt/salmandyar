import { useState } from "react";
import { Star, Menu } from "lucide-react";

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
        <h1>Salmandyar</h1>
        <button
          type="button"
          className="menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>

        
      </header>

      <main className="favorites-content">
        
        <h2>My Favorites</h2>
        
        {favorites.length > 0 ? (
          <div className="duties-list">

            {favorites.map((duty) => (
              <div className="duty-item" key={duty.id}>

                <div className="favorite-duty-info">
                  <span className="duty-title">{duty.title}</span>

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