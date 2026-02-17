import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "50px",
    },
    count: {
      fontSize: "40px",
      margin: "20px 0",
    },
    buttonGroup: {
      display: "flex",
      justifyContent: "center",
      gap: "10px",
    },
    button: {
      padding: "10px 20px",
      fontSize: "16px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      <h2>Counter App</h2>

      <div style={styles.count}>{count}</div>

      <div style={styles.buttonGroup}>
        <button
          style={styles.button}
          onClick={() => setCount(count + 1)}
        >
          Increment
        </button>

        <button
          style={styles.button}
          onClick={() => setCount(count - 1)}
        >
          Decrement
        </button>

        <button
          style={styles.button}
          onClick={() => setCount(0)}
        >
          Reset
        </button>
      </div>
    </div>
  );
}
