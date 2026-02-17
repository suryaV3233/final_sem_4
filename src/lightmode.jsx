import { useState } from "react";

export default function ThemeToggle() {
  const [darkMode, setDarkMode] = useState(false);

  const styles = {
    container: {
      height: "100vh",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
      backgroundColor: darkMode ? "#121212" : "#ffffff",
      color: darkMode ? "#ffffff" : "#000000",
      transition: "all 0.3s ease",
    },
    button: {
      padding: "10px 20px",
      fontSize: "16px",
      marginTop: "20px",
      cursor: "pointer",
      borderRadius: "5px",
      border: "none",
    },
  };

  return (
    <div style={styles.container}>
      <h2>{darkMode ? "Dark Mode 🌙" : "Light Mode ☀️"}</h2>

      <button
        style={styles.button}
        onClick={() => setDarkMode(!darkMode)}
      >
        Toggle Mode
      </button>
    </div>
  );
}
