import React, { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");
  const [output, setOutput] = useState(null);

  // Logic to count how many numbers are divisible by digits 1 through 9
  const countMultiples = (numbers) => {
    const result = {};
    for (let i = 1; i <= 9; i++) {
      result[i] = numbers.filter((num) => num % i === 0).length;
    }
    return result;
  };

  const handleSubmit = () => {
    const parsed = input
      .split(",")
      .map((n) => parseInt(n.trim()))
      .filter((n) => !isNaN(n));

    if (parsed.length === 0) {
      setOutput({ error: "Please enter a valid list of numbers." });
      return;
    }

    const result = countMultiples(parsed);
    setOutput(result);
  };

  return (
    <div className="container">
      <h2>Count Multiples of 1–9</h2>
      <input
        type="text"
        placeholder="Enter numbers separated by commas"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        className="input"
      />
      <button onClick={handleSubmit} className="button">Count</button>

      {output && (
        <div className="output">
          {output.error ? (
            <p className="error">{output.error}</p>
          ) : (
            <ul>
              {Object.entries(output).map(([key, value]) => (
                <li key={key}>Divisible by {key}: {value}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

export default App;
