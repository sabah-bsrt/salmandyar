import Login from "./pages/Login";
import Signup from "./pages/Signup";
import ForgotPassword from "./pages/ForgotPassword";
import Home from "./pages/Home";
import FAQ from "./pages/FAQ";
import Profile from "./pages/Profile";
import Duties from "./pages/Duties";
import Favorites from "./pages/Favorites";
import MyDuties from "./pages/MyDuties";
import AvailableRequests from "./pages/AvailableRequests";
import "./App.css";

function App() {
  const currentPath = window.location.pathname;
  
  if (currentPath === "/login") return <Login />;
  if (currentPath === "/signup") return <Signup />;
  if (currentPath === "/forgot-password") return <ForgotPassword />;
  if (currentPath === "/home") return <Home />;
  if (currentPath === "/faq") return <FAQ />;
  if (currentPath === "/profile") return <Profile />;
  if (currentPath === "/duties") return <Duties />;
  if (currentPath === "/favorites") return <Favorites />;
  if (currentPath === "/my-duties") return <MyDuties />;
  if (currentPath === "/available-requests") return <AvailableRequests />;

  return (
    <div className="welcome-container">
      <div className="welcome-card">

        <img src="/login-logo.jpg"  alt="Salmandyar"  className="welcome-image"  />

        <h1 className="welcome-title">Welcome to Salmandyar</h1>

        <p className="welcome-description">Smart companionship for a better life</p>

        <div className="button-container">
          <button className="login-button" onClick={() => {window.location.href="/login";}}>Log In</button>
          <button className="signup-button" onClick={() => {window.location.href="/signup";}}>Sign Up</button>
        </div>
      </div>
    </div>
  );
}

export default App;
