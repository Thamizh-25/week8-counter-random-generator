
import { useState } from "react";
import "./App.css";

// FEATURE 1: COUNTER
function Counter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  const decrement = () => {
    setCount((prev) => Math.max(0, prev - 1));
  };

  const reset = () => {
    setCount(0);
  };

  return (
    <section className="feature-card counter-card">

      <div className="card-top">
        <div className="feature-icon purple-icon">＋</div>
        <span className="feature-tag purple-tag">FEATURE 01</span>
      </div>

      <h2>Counter</h2>

      <p className="card-description">
        Keep track of your numbers with ease.
      </p>

      <div className="number-display counter-display">
        <span className="number-value">{count}</span>
        <span className="number-caption">CURRENT COUNT</span>
      </div>

      <div className="counter-buttons">
        <button className="action-btn increment-btn" onClick={increment}>
          <span>＋</span> Increment
        </button>

        <button
          className="action-btn decrement-btn"
          onClick={decrement}
          disabled={count === 0}
        >
          <span>－</span> Decrement
        </button>

        <button className="reset-btn" onClick={reset} title="Reset counter">
          ↻
        </button>
      </div>

      <div className={`status-message ${count === 0 ? "warning" : "success"}`}>
        <span className="status-dot"></span>
        {count === 0
          ? "Minimum limit reached"
          : "Counter is running smoothly"}
      </div>

    </section>
  );
}

// FEATURE 2: RANDOM NUMBER GENERATOR
function RandomNumberGenerator() {
  const [randomNumber, setRandomNumber] = useState(null);

  const generateNumber = () => {
    const number = Math.floor(Math.random() * 100) + 1;
    setRandomNumber(number);
  };

  return (
    <section className="feature-card random-card">

      <div className="card-top">
        <div className="feature-icon cyan-icon">✦</div>
        <span className="feature-tag cyan-tag">FEATURE 02</span>
      </div>

      <h2>Random Generator</h2>

      <p className="card-description">
        Discover a new number with every click.
      </p>

      <div className="number-display random-display">
        <span className="number-value">
          {randomNumber !== null ? randomNumber : "?"}
        </span>
        <span className="number-caption">
          {randomNumber !== null ? "YOUR RANDOM NUMBER" : "WAITING FOR GENERATION"}
        </span>
      </div>

      <button className="generate-btn" onClick={generateNumber}>
        <span>✦</span> Generate Random Number
        <span className="arrow">→</span>
      </button>

      <div className={`status-message ${randomNumber === null ? "warning" : "success"}`}>
        <span className="status-dot"></span>
        {randomNumber === null
          ? "No number generated yet"
          : "Your number is ready!"}
      </div>

    </section>
  );
}

// MAIN APP COMPONENT
function App() {
  return (
    <main className="app-container">

      <nav className="navbar">
        <div className="brand">
          <div className="brand-icon">R</div>
          <span>React<span className="brand-highlight">Lab</span></span>
        </div>

        <div className="nav-label">
          <span className="online-dot"></span>
          Interactive Playground
        </div>
      </nav>

      <header className="hero">
        <span className="hero-tag">WEEK 08 · REACT PROJECT</span>

        <h1>
          Small features.
          <br />
          <span>Big possibilities.</span>
        </h1>

        <p>
          Explore interactive React components through state,
          events and dynamic updates.
        </p>
      </header>

      <section className="features-section">

        <div className="section-heading">
          <div>
            <span className="section-label">YOUR WORKSPACE</span>
            <h3>Interactive Tools</h3>
          </div>

          <span className="tools-count">02 COMPONENTS</span>
        </div>

        <div className="features">
          <Counter />
          <RandomNumberGenerator />
        </div>

      </section>

      <footer>
        <p>Built with <span>♥</span> using React & useState</p>
        <p>WEEK 08 PROJECT · 2026</p>
      </footer>

    </main>
  );
}

export default App;
