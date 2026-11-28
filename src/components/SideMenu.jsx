
import {
  X,
  Heart,
  ListTodo,
  UserRound,
  CircleHelp,
  LogOut
} from "lucide-react";

import "./SideMenu.css";

function SideMenu({ isOpen, onClose }) {
  return (
    <>
      {isOpen && (
        <div className="menu-overlay" onClick={onClose}></div>
      )}

      <aside className={`side-menu ${isOpen ? "open" : ""}`}>
        <button
          type="button"
          className="close-menu"
          onClick={onClose}
          aria-label="Close menu"
        >
          <X />
        </button>

        <nav className="side-menu-links">
          <a href="/favourites" onClick={onClose}>
            <Heart />
            <span>Favourites</span>
          </a>

          <a href="/duties" onClick={onClose}>
            <ListTodo />
            <span>Duties</span>
          </a>

          <a href="/profile" onClick={onClose}>
            <UserRound />
            <span>Profile</span>
          </a>

          <a href="/faq" onClick={onClose}>
            <CircleHelp />
            <span>FAQ</span>
          </a>

          <a href="/login" onClick={onClose}>
            <LogOut />
            <span>Exit</span>
          </a>
        </nav>
      </aside>
    </>
  );
}

export default SideMenu;
