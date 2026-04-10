import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const [user, setUser] = useState("");
  const nav = useNavigate();

  // 🔥 FINAL USERNAME EXTRACTOR (handles EVERYTHING)
  const extractUsername = (input) => {
    if (!input) return "";

    input = input.trim();

    // If it's a GitHub URL
    if (input.includes("github.com")) {
      try {
        const url = new URL(input);

        // Example:
        // /Ganvichintuhdkotte/portfolio-evaluator
        const parts = url.pathname.split("/").filter(Boolean);

        return parts[0]; // ✅ Always username only
      } catch {
        return "";
      }
    }

    // If it's plain username
    return input;
  };

  const handleSearch = () => {
    const username = extractUsername(user);

    // 🔍 Debug (see in console)
    console.log("Extracted username:", username);

    if (!username) {
      alert("❌ Please enter a valid GitHub username or link");
      return;
    }

    nav(`/report/${username}`);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.title}>Developer Portfolio Evaluator</h1>

      <input
        type="text"
        placeholder="Enter GitHub username or link"
        value={user}
        onChange={(e) => setUser(e.target.value)}
        style={styles.input}
      />

      <button onClick={handleSearch} style={styles.button}>
        Analyze
      </button>
    </div>
  );
};

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
    background: "#0f172a",
    color: "white",
  },
  title: {
    fontSize: "32px",
    marginBottom: "20px",
  },
  input: {
    padding: "10px",
    width: "320px",
    borderRadius: "8px",
    border: "none",
    marginBottom: "15px",
    fontSize: "16px",
  },
  button: {
    padding: "10px 20px",
    borderRadius: "8px",
    border: "none",
    background: "#38bdf8",
    color: "black",
    fontWeight: "bold",
    cursor: "pointer",
  },
};

export default Home;