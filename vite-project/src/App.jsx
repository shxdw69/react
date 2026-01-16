import { useState } from "react";

export default function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div style={styles.container}>
      <h1>Counter</h1>
      <h2>{count}</h2>

      <div style={styles.buttons}>
        <button style={styles.btn} onClick={() => setCount(count - 1)}>
          Decrease
        </button>
        <button style={styles.btn} onClick={() => setCount(0)}>
          Reset
        </button>
        <button style={styles.btn} onClick={() => setCount(count + 1)}>
          Increase
        </button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    minHeight: "90vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    fontFamily: "Arial, sans-serif",
  },
  buttons: {
    gap: "10px",
    display: "flex",
  },
  btn: {
    padding: "10px 16px",
    borderRadius: "5px",
    border: "1px solid",
    fontSize: "16px",
    cursor: "pointer",
  },
};
