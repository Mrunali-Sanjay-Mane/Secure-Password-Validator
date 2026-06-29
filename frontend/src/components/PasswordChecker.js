import React, { useState } from "react";
import axios from "axios";
import "./PasswordChecker.css";

function PasswordChecker() {
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [strength, setStrength] = useState("");
  const [score, setScore] = useState(0);
  const [suggestions, setSuggestions] = useState([]);

  const checkPassword = async () => {
    if (password.trim() === "") {
      alert("Please enter a password.");
      return;
    }

    try {
      const response = await axios.post(
        "http://127.0.0.1:5000/check-password",
        {
          password: password,
        }
      );

      setStrength(response.data.strength);
      setScore(response.data.score);
      setSuggestions(response.data.suggestions);
    } catch (error) {
      console.error(error);
      alert("Unable to connect to the backend.");
    }
  };

  const getColor = () => {
    if (strength === "Weak") return "red";
    if (strength === "Medium") return "orange";
    if (strength === "Strong") return "green";
    return "gray";
  };

  return (
    <div className="password-box">

      <input
        type={showPassword ? "text" : "password"}
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <div className="checkbox">
        <input
          type="checkbox"
          id="show"
          onChange={() => setShowPassword(!showPassword)}
        />
        <label htmlFor="show"> Show Password</label>
      </div>

      <button onClick={checkPassword}>
        Check Strength
      </button>

      {strength && (
        <>
          <h3 style={{ color: getColor() }}>
            Strength : {strength}
          </h3>

          <p>
            Score : {score} / 5
          </p>

          {suggestions.length > 0 ? (
            <>
              <h4>Suggestions</h4>
              <ul>
                {suggestions.map((item, index) => (
                  <li key={index}>{item}</li>
                ))}
              </ul>
            </>
          ) : (
            <p style={{ color: "green" }}>
              Excellent! Your password is strong.
            </p>
          )}
        </>
      )}

    </div>
  );
}

export default PasswordChecker;