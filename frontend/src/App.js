import React from "react";
import "./App.css";
import PasswordChecker from "./components/PasswordChecker";

function App() {
  return (
    <div className="App">
      <div className="container">
        <h1>Password Strength Checker</h1>
        <PasswordChecker />
      </div>
    </div>
  );
}

export default App;