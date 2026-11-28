
import { CheckCheck, UserRound, House } from "lucide-react";
import "./BottomNav.css";

function BottomNav() {
  return (
    <nav className="bottom-nav">
      <a href="/done-duties" className="bottom-nav-item">
        <CheckCheck />
        <span>Done Duties</span>
      </a>

      <a href="/profile" className="bottom-nav-item">
        <UserRound />
        <span>Profile</span>
      </a>

      <a href="/home" className="bottom-nav-item active">
        <House />
        <span>Home</span>
      </a>
    </nav>
  );
}

export default BottomNav;
