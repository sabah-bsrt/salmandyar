
import { useState } from "react";
import { UserRound, Pencil, Save, X, Mail, Phone, MapPin,  CalendarDays,  HeartPulse,  Menu } from "lucide-react";
import BottomNav from "../components/BottomNav";
import SideMenu from "../components/SideMenu";
import "./Profile.css";

function getSavedUser() {
  const savedUser = localStorage.getItem("salmandyarUser");

  if (savedUser) {
    try {
      return JSON.parse(savedUser);
    } catch {
      return {};
    }
  }

  return {};
}

function Profile() {
  const [user, setUser] = useState(getSavedUser);
  const [formData, setFormData] = useState(getSavedUser);
  const [isEditing, setIsEditing] = useState(false);
  const [message, setMessage] = useState("");
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData((previousData) => ({
      ...previousData,
      [name]: value
    }));
  }

  function handleSave(event) {
    event.preventDefault();

    const updatedUser = {
      ...formData,
      diseases:
        typeof formData.diseases === "string"
          ? formData.diseases
              .split(",")
              .map((item) => item.trim())
              .filter(Boolean)
          : formData.diseases || []
    };

    localStorage.setItem(
      "salmandyarUser",
      JSON.stringify(updatedUser)
    );

    setUser(updatedUser);
    setFormData(updatedUser);
    setIsEditing(false);
    setMessage("Your profile has been updated successfully!");
  }

  function handleCancel() {
    setFormData(user);
    setIsEditing(false);
    setMessage("");
  }

  if (!localStorage.getItem("salmandyarUser")) {
    return (
      <div className="profile-page">
        <div className="profile-empty">
          <UserRound size={55} />
          <h2>No Profile Found</h2>
          <p>Please create an account first.</p>
          <a href="/signup">Go to Sign Up</a>
        </div>

        <BottomNav />
      </div>
    );
  }

  const diseasesText = Array.isArray(user.diseases)
    ? user.diseases.join(", ")
    : user.diseases || "None";

  return (
    <div className="profile-page">
      <header className="profile-header">
        <h1 className="brand-name">Salmandyar</h1>
        
        <button
          type="button"
          className="profile-menu-button"
          onClick={() => setIsMenuOpen(true)}
          aria-label="Open menu"
        >
          <Menu />
        </button>
      </header>

      <main className="profile-content">

        <div className="profile-avatar">
          <UserRound />
        </div>

        <h2>
          {user.firstName || "User"} {user.lastName || ""}
        </h2>

        <div className="profile-section-title">
          <h2>Personal Information</h2>

          {!isEditing && (
            <button
              type="button"
              className="edit-button"
              onClick={() => {
                setFormData(user);
                setIsEditing(true);
                setMessage("");
              }}
            >
              <Pencil size={18} />
              Edit Profile
            </button>
          )}
        </div>

        {message && (
          <p className="profile-message">{message}</p>
        )}

        {isEditing ? (
          <form className="profile-form" onSubmit={handleSave}>
            <div className="profile-field">
              <label htmlFor="firstName">First Name</label>
              <input
                id="firstName"
                name="firstName"
                value={formData.firstName || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="lastName">Last Name</label>
              <input
                id="lastName"
                name="lastName"
                value={formData.lastName || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="email">Email Address</label>
              <input
                id="email"
                name="email"
                type="email"
                value={formData.email || ""}
                onChange={handleChange}
                required
              />
            </div>

            <div className="profile-field">
              <label htmlFor="phone">Phone Number</label>
              <input
                id="phone"
                name="phone"
                type="tel"
                value={formData.phone || ""}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="address">Address</label>
              <textarea
                id="address"
                name="address"
                value={formData.address || ""}
                onChange={handleChange}
                rows="3"
              />
            </div>

            <div className="profile-field">
              <label htmlFor="gender">Gender</label>
              <select
                id="gender"
                name="gender"
                value={formData.gender || ""}
                onChange={handleChange}
              >
                <option value="">Select Gender</option>
                <option value="Male">Male</option>
                <option value="Female">Female</option>
              </select>
            </div>

            <div className="profile-field">
              <label htmlFor="birthDate">Date of Birth</label>
              <input
                id="birthDate"
                name="birthDate"
                type="date"
                value={formData.birthDate || ""}
                onChange={handleChange}
              />
            </div>

            <div className="profile-field">
              <label htmlFor="userType">User Type</label>
              <select
                id="userType"
                name="userType"
                value={formData.userType || ""}
                onChange={handleChange}
              >
                <option value="">Select User Type</option>
                <option value="Student">Student</option>
                <option value="Senior">Senior</option>
              </select>
            </div>

            <div className="profile-field">
              <label htmlFor="diseases">
                Health Information
              </label>
              <input
                id="diseases"
                name="diseases"
                value={
                  Array.isArray(formData.diseases)
                    ? formData.diseases.join(", ")
                    : formData.diseases || ""
                }
                onChange={handleChange}
                placeholder="Separate items with commas"
              />
              <small>
                Separate multiple entries with commas.
              </small>
            </div>

            <div className="profile-actions">
              <button type="submit" className="save-button">
                <Save size={18} />
                Save Changes
              </button>

              <button
                type="button"
                className="cancel-button"
                onClick={handleCancel}
              >
                <X size={18} />
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="profile-details">
            <div className="profile-detail">
              <Mail />
              <div>
                <span>Email Address</span>
                <p>{user.email || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <Phone />
              <div>
                <span>Phone Number</span>
                <p>{user.phone || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <MapPin />
              <div>
                <span>Address</span>
                <p>{user.address || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <UserRound />
              <div>
                <span>Gender</span>
                <p>{user.gender || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <CalendarDays />
              <div>
                <span>Date of Birth</span>
                <p>{user.birthDate || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <UserRound />
              <div>
                <span>User Type</span>
                <p>{user.userType || "Not provided"}</p>
              </div>
            </div>

            <div className="profile-detail">
              <HeartPulse />
              <div>
                <span>Health Information</span>
                <p>{diseasesText || "None"}</p>
              </div>
            </div>
          </div>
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

export default Profile;
