import { useState } from "react";

export default function App() {
  return (
    <div className="App">
      <h1>React Counter</h1>
      <Counter />
    </div>
  );
}

export function Counter() {
  const [count, setCount] = useState(0);
  const [steps, setSteps] = useState(1);
  return (
    <div style={{ textAlign: "center" }}>
      <div
        style={{
          fontSize: "1rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button onClick={() => setSteps((s) => s - 1)}>-</button>
        <p>Steps: {steps}</p>
        <button onClick={() => setSteps((s) => s + 1)}>+</button>
      </div>
      <div
        style={{
          fontSize: "1rem",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <button onClick={() => setCount((c) => c - steps)}>-</button>
        <p>count: {count}</p>
        <button onClick={() => setCount((c) => c + steps)}>+</button>
      </div>
      <div
        style={{
          textAlign: "center",
          fontSize: "1rem",
          marginTop: "1rem",
          color: "blue",
          fontweight: "bold",
        }}
      >
        <p>{Math.round(count * 24)} hours from today is </p>
        <p>
          {count} days from today is{" "}
          {new Date(Date.now() + count * 24 * 60 * 60 * 1000).toDateString()}
        </p>
        <p>{Math.round(count / 7)} weeks from today</p>
        <p>{Math.round(count / 30)} months from today</p>
        <p>{Math.round(count / 90)} seasons from today</p>
        <p>{Math.round(count / 365)} years from today</p>
      </div>
    </div>
  );
}
