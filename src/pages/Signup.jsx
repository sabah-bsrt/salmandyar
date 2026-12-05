import { useEffect, useState } from "react";
import "./Signup.css";
import {
  calculateAge,
  initializeDemoUsers,
  registerUser,
} from "../utils/dutyStorage";

function Signup() {
  const [selectedDiseases, setSelectedDiseases] = useState([]);
  const [error, setError] = useState("");

  useEffect(() => {
    initializeDemoUsers();
  }, []);

  const diseases = [
    "Diabetes",
    "High Blood Pressure",
    "Heart Disease",
    "Arthritis",
    "Alzheimer's Disease",
    "Other",
    "None",
  ];

  function handleDiseaseChange(disease) {
    if (disease === "None") {
      setSelectedDiseases(["None"]);
      return;
    }

    setSelectedDiseases((previous) => {
      const withoutNone = previous.filter((item) => item !== "None");

      if (withoutNone.includes(disease)) {
        return withoutNone.filter((item) => item !== disease);
      }

      return [...withoutNone, disease];
    });
  }

  function handleSubmit(event) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.target);
    const userData = Object.fromEntries(formData.entries());

    // Calculate age using the date of birth
    const age = calculateAge(userData.birthDate);

    if (age === null) {
      setError("Please enter a valid date of birth.");
      return;
    }

    // Check minimum age according to user type
    if (userData.userType === "student" && age < 17) {
      setError("Students must be at least 17 years old.");
      return;
    }

    if (userData.userType === "elder" && age < 55) {
      setError("Seniors must be at least 55 years old.");
      return;
    }

    userData.age = age;
    userData.diseases = selectedDiseases;

    // Prototype only: password is stored for local demo login
    const result = registerUser(userData);

    if (!result.success) {
      setError(result.message);
      return;
    }

    alert("Your account has been created successfully!");
    window.location.href = "/home";
  }

  return (
    <div className="signup-page">
      <div className="signup-card">
        <h1>Create Your Account</h1>

        <p className="signup-description">
          Join Salmandyar today
        </p>

        <form className="signup-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="firstName">First Name</label>
            <input
              type="text"
              id="firstName"
              name="firstName"
              placeholder="Enter your first name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="lastName">Last Name</label>
            <input
              type="text"
              id="lastName"
              name="lastName"
              placeholder="Enter your last name"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              placeholder="Enter your email address"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="address">Address</label>
            <textarea
              id="address"
              name="address"
              placeholder="Enter your address"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="phone">Mobile Phone</label>
            <input
              type="tel"
              id="phone"
              name="phone"
              placeholder="Enter your phone number"
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>
            <input
              type="password"
              id="password"
              name="password"
              placeholder="Create a password"
              required
              minLength={6}
            />
          </div>

          <div className="form-group">
            <label htmlFor="gender">Gender</label>
            <select
              id="gender"
              name="gender"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select gender
              </option>
              <option value="Male">Male</option>
              <option value="Female">Female</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="birthDate">Date of Birth</label>
            <input
              type="date"
              id="birthDate"
              name="birthDate"
              max={new Date().toLocaleDateString("en-CA")}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="userType">User Type</label>
            <select
              id="userType"
              name="userType"
              required
              defaultValue=""
            >
              <option value="" disabled>
                Select User Type
              </option>
              <option value="student">Student</option>
              <option value="elder">Senior</option>
            </select>

            <p className="form-hint">
              Students must be at least 17 years old.
              Seniors must be at least 55 years old.
            </p>
          </div>

          <div className="form-group">
            <label>Medical Conditions</label>

            <p className="form-hint">
              Select all that apply
            </p>

            <div className="checkbox-group">
              {diseases.map((disease) => (
                <label key={disease}>
                  <input
                    type="checkbox"
                    name="diseases"
                    value={disease}
                    checked={selectedDiseases.includes(disease)}
                    onChange={() => handleDiseaseChange(disease)}
                  />
                  {disease}
                </label>
              ))}
            </div>
          </div>

          {error && (
            <p className="signup-error" role="alert">
              {error}
            </p>
          )}

          <button type="submit" className="signup-submit">
            Create Account
          </button>
        </form>

        <p className="login-text">
          Already have an account? <a href="/login">Log In</a>
        </p>
      </div>
    </div>
  );
}

export default Signup;