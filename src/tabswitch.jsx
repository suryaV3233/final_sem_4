import { useState } from "react";
import "./App.css";

export default function Tabs() {
  const [activeTab, setActiveTab] = useState("home");

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    tabContainer: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      marginBottom: "20px",
    },
    contentBox: {
      border: "1px solid #ccc",
      padding: "20px",
      width: "300px",
      margin: "0 auto",
      borderRadius: "8px",
    },
  };

  return (
    <>
      <div style={styles.container}>
        <h2>Tab Navigation Example</h2>

        {/* Tab Buttons */}
        <div style={styles.tabContainer}>
          <button onClick={() => setActiveTab("home")}>
            Home
          </button>
          <button onClick={() => setActiveTab("about")}>
            About
          </button>
          <button onClick={() => setActiveTab("contact")}>
            Contact
          </button>
        </div>

        {/* Conditional Content */}
        <div style={styles.contentBox}>
          {activeTab === "home" && (
            <p>Welcome to the Home tab</p>
          )}
          {activeTab === "about" && (
            <p>About us: We are learning React conditional rendering and tabs.</p>
          )}
          {activeTab === "contact" && (
            <p>Contact us at: contact@example.com</p>
          )}
        </div>
      </div>
    </>
  );
}
