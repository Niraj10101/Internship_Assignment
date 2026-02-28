import React, { useState } from "react";

function Counter() {
  // simple state for count
  const [count, setCount] = useState(0);

  const handleIncrease = () => {
    setCount(count + 1);
  };

  const handleDecrease = () => {
    setCount(count - 1);
  };

  return (
    <div>
      <h2>Counter: {count}</h2>
      <button onClick={handleIncrease}>+</button>
      <button onClick={handleDecrease} style={{ marginLeft: "10px" }}>
        -
      </button>
    </div>
  );
}

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Assignment 10 - Counter</h1>
      <Counter />
    </div>
  );
}

export default App;

