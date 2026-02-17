import { useState } from "react";

export default function RealTimeCalculator() {
  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");

  const number1 = parseFloat(num1) || 0;
  const number2 = parseFloat(num2) || 0;

  const styles = {
    container: {
      textAlign: "center",
      marginTop: "40px",
    },
    input: {
      padding: "8px",
      margin: "10px",
      width: "120px",
    },
    resultBox: {
      marginTop: "20px",
      fontSize: "18px",
      border: "1px solid #ccc",
      display: "inline-block",
      padding: "15px",
      borderRadius: "8px",
    },
  };

  return (
    <div style={styles.container}>
      <h2>Real-Time Arithmetic Operations</h2>

      <div>
        <input
          type="number"
          placeholder="Enter first number"
          value={num1}
          onChange={(e) => setNum1(e.target.value)}
          style={styles.input}
        />

        <input
          type="number"
          placeholder="Enter second number"
          value={num2}
          onChange={(e) => setNum2(e.target.value)}
          style={styles.input}
        />
      </div>

      <div style={styles.resultBox}>
        <p>Addition: {number1 + number2}</p>
        <p>Subtraction: {number1 - number2}</p>
        <p>Multiplication: {number1 * number2}</p>
        <p>
          Division:{" "}
          {number2 !== 0 ? (number1 / number2).toFixed(2) : "Cannot divide by 0"}
        </p>
      </div>
    </div>
  );
}
