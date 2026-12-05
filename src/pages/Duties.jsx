
import { useState } from "react";
import { Star, Menu } from "lucide-react";

import dutiesData from "../data/dutiesData";
import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";
import RequestDutyModal from "../components/RequestDutyModal";
import { getDutyRequests, getCurrentUser } from "../utils/dutyStorage";

import "./Duties.css";

function Duties() {
  const params = new URLSearchParams(window.location.search);
  const category = params.get("category");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [selectedDuty, setSelectedDuty] = useState(null);
  const [currentUser] = useState(() => getCurrentUser());
  const [noRequestDuty, setNoRequestDuty] = useState(null);
  const duties = dutiesData[category] || [];

  const [favorites, setFavorites] = useState(() => {
    try {
      return (
        JSON.parse(
          localStorage.getItem("salmandyarFavorites")
        ) || []
      );
    } catch {
      return [];
    }
  });

  // Add or remove a duty from Favorites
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
      updatedFavorites = [
        ...favorites,
        { ...duty, category },
      ];
    }

    setFavorites(updatedFavorites);

    localStorage.setItem(
      "salmandyarFavorites",
      JSON.stringify(updatedFavorites)
    );
  }

  // Select a duty to request help
  function handleDutyClick(duty) {
    if (currentUser?.userType === "elder") {
      setSelectedDuty({
        ...duty,
        category,
      });
      return;
    }

    if (currentUser?.userType === "student") {
      const pendingRequests = getDutyRequests().filter(
        (request) =>
          request.dutyId === duty.id &&
          request.category === category &&
          request.status === "pending"
      );

      if (pendingRequests.length > 0) {
        window.location.href =
          `/available-requests?dutyId=${encodeURIComponent(duty.id)}`;
      } else {
        setNoRequestDuty(duty);
      }
    }
  }

  // Check whether a duty is already in Favorites
  function isFavorite(dutyId) {
    return favorites.some(
      (item) => item.id === dutyId
    );
  }

  return (
    <div className="duties-page">

      {/* Header */}
      <header className="duties-header">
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

      {/* Duties List */}
      <main className="duties-content">

        <h2>{category || "Duties"}</h2>
      
        {duties.length > 0 ? (
          <div className="duties-list">

            {duties.map((duty) => (
              <div
                key={duty.id}
                className="duty-card"
                onClick={() => handleDutyClick(duty)}
              >
                <h3>{duty.title}</h3>

                <button
                  className="favorite-button"
                  onClick={(event) => {
                    event.stopPropagation();
                    toggleFavorite(duty);
                  }}
                  aria-label={
                    isFavorite(duty.id)
                      ? "Remove from favorites"
                      : "Add to favorites"
                  }
                >
                  <Star
                    fill={
                      isFavorite(duty.id)
                        ? "#737b0b"
                        : "none"
                    }
                  />
                </button>

              </div>
            ))}

          </div>
        ) : (
          <p className="no-duties">
            No duties found in this category.
          </p>
        )}

      </main>

      {/* Request Help Modal */}
      {selectedDuty && (
        <RequestDutyModal
          duty={selectedDuty}
          onClose={() => setSelectedDuty(null)}
          onSuccess={() => {
            setSelectedDuty(null);
            window.location.href = "/my-duties";
          }}
        />
      )}
  {noRequestDuty && (
    <div
      className="no-request-overlay"
      onClick={() => setNoRequestDuty(null)}
    >
      <div
        className="no-request-popup"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          className="no-request-close"
          onClick={() => setNoRequestDuty(null)}
          aria-label="Close"
        >
          ×
        </button>

        <div className="no-request-icon">
          <span>!</span>
        </div>

        <h2>No Requests Available</h2>

        <p>
          There are currently no requests from elderly users
          for <strong>{noRequestDuty.title}</strong>.
        </p>

        <button
          className="no-request-ok"
          onClick={() => setNoRequestDuty(null)}
        >
          OK
        </button>
      </div>
    </div>
  )}
      <BottomNav />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

    </div>
  );
}

export default Duties;
