import React, { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [count, setCount] = useState(() => {
    const savedCount = localStorage.getItem("counterValue");
    if (savedCount !== null) {
      const parsed = JSON.parse(savedCount);
      return parsed < 10 ? 0 : parsed;
    }
    return 0;
  });

  useEffect(() => {
    localStorage.setItem("counterValue", count);
  }, [count]);

  const addCount = (amount) => {
    setCount(count + amount);
  };

  const subtractCount = (amount) => {
    setCount(Math.max(0, count - amount));
  };

  const resetCount = () => {
    setCount(0);
  };

  return (
    <div className="app">
      <div className="counter-card">
        <h1>Counter App</h1>

        <div className="counter-display">
          <span className="count-number">{count}</span>
        </div>

        <div className="buttons">
          <div className="button-row">
            <button className="btn add-btn" onClick={() => addCount(1)}>
              +1
            </button>
            <button className="btn add-btn" onClick={() => addCount(5)}>
              +5
            </button>
            <button className="btn add-btn" onClick={() => addCount(10)}>
              +10
            </button>
          </div>

          <div className="button-row">
            <button className="btn subtract-btn" onClick={() => subtractCount(1)}>
              -1
            </button>
            <button className="btn subtract-btn" onClick={() => subtractCount(5)}>
              -5
            </button>
            <button className="btn subtract-btn" onClick={() => subtractCount(10)}>
              -10
            </button>
          </div>

          <button className="btn reset-btn" onClick={resetCount}>
            Reset
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;