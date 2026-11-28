
import { useState } from "react";

import { Menu, House, Wallet, Palette, BookOpen, Ellipsis } from "lucide-react";

import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";

import "./Home.css";

function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const categories = [
    {
      name: "House Duties",
      icon: House
    },
    {
      name: "Financial Duties",
      icon: Wallet
    },
    {
      name: "Spending Time",
      icon: Palette
    },
    {
      name: "Education",
      icon: BookOpen
    },
    {
      name: "Others",
      icon: Ellipsis
    }
  ];

  return (
    <div className="home-page">

      <header className="home-header">
        <h1 className="brand-name">Salmandyar</h1>

        <button
          type="button"
          className="menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </header>

      <main className="home-content">

        <h2>Main Page</h2>

        <div className="category-list">
          {categories.map((category) => {
            const Icon = category.icon;

            return (
              <button
                key={category.name}
                className="category-button"
                onClick={() => {
                  window.location.href = `/duties?category=${encodeURIComponent(
                    category.name
                  )}`;
                }}
              >
                <category.icon />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

      </main>

      <BottomNav />

      <SideMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
      />

    </div>
  );
}

export default Home;
