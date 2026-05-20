"use client";

import { useState } from "react";

export default function Home() {

  const [count, setCount] = useState(0);

  return (
    <div className="container">

      <h1>Counter App</h1>

      <div className="count">
        {count}
      </div>

      <button
        className="btn"
        onClick={() => setCount(count + 1)}
      >
        Increase
      </button>

      <button
        className="btn"
        onClick={() => setCount(count - 1)}
      >
        Decrease
      </button>

    </div>
  );
}