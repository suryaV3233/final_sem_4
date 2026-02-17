import { useState } from "react";

export default function ColorPicker() {
  const [color, setColor] = useState("white");

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    box: {
      width: "300px",
      height: "150px",
      margin: "20px auto",
      border: "2px solid #333",
      backgroundColor: color,
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
      flexWrap: "wrap",
    },
    button: {
      padding: "10px 15px",
      cursor: "pointer",
      border: "none",
      color: "white",
      fontWeight: "bold",
    },
  };

  return (
    <div style={styles.container}>
      <h2>RGB Color Picker</h2>

      <div style={styles.box}>
        {color}
      </div>

      <div style={styles.buttonGroup}>
        <button
          style={{ ...styles.button, backgroundColor: "red" }}
          onClick={() => setColor("red")}
        >
          Red
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "green" }}
          onClick={() => setColor("green")}
        >
          Green
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "blue" }}
          onClick={() => setColor("blue")}
        >
          Blue
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "rgb(255,165,0)" }}
          onClick={() => setColor("rgb(255,165,0)")}
        >
          Orange
        </button>

        <button
          style={{ ...styles.button, backgroundColor: "rgb(128,0,128)" }}
          onClick={() => setColor("rgb(128,0,128)")}
        >
          Purple
        </button>
      </div>
    </div>
  );
}
