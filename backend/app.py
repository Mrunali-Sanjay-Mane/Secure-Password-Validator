from flask import Flask, request, jsonify
from flask_cors import CORS
import re

COMMON_PASSWORDS = [
    "123456",
    "123456789",
    "password",
    "12345678",
    "qwerty",
    "abc123",
    "password123",
    "admin",
    "letmein",
    "welcome",
    "iloveyou",
    "111111",
    "123123",
    "000000"
]

app = Flask(__name__)
CORS(app)


@app.route("/")
def home():
    return jsonify({"message": "Password Strength Checker API is Running"})


@app.route("/check-password", methods=["POST"])
def check_password():
    data = request.get_json()
    password = data.get("password", "").strip().lower()

    # COMMON PASSWORD CHECK
    if password.lower() in COMMON_PASSWORDS:
        return jsonify({
        "strength": "Weak (Common Password)",
        "score": 0,
        "suggestions": [
            "⚠️ This is a commonly used password.",
            "Please choose a completely different and stronger password."
        ]
    })

    score = 0
    suggestions = []

    # Check length
    if len(password) >= 8:
        score += 1
    else:
        suggestions.append("Password should be at least 8 characters long.")

    # Check uppercase
    if re.search(r"[A-Z]", password):
        score += 1
    else:
        suggestions.append("Add at least one uppercase letter.")

    # Check lowercase
    if re.search(r"[a-z]", password):
        score += 1
    else:
        suggestions.append("Add at least one lowercase letter.")

    # Check number
    if re.search(r"\d", password):
        score += 1
    else:
        suggestions.append("Add at least one number.")

    # Check special character
    if re.search(r"[!@#$%^&*(),.?\":{}|<>]", password):
        score += 1
    else:
        suggestions.append("Add at least one special character.")

    # Determine strength
    if score <= 2:
        strength = "Weak"
    elif score <= 4:
        strength = "Medium"
    else:
        strength = "Strong"

    return jsonify({
        "strength": strength,
        "score": score,
        "suggestions": suggestions
    })


if __name__ == "__main__":
    app.run(debug=False)
    