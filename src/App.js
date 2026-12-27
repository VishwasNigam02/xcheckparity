import { useState } from "react";
import "./App.css";

const WHOLE_NUMBER = /^[+-]?\d+$/;

const getMessage = (input) => {
  const number = input.trim();
  // Only whole numbers can be even or odd, so 2.5 is not valid either
  if (!WHOLE_NUMBER.test(number)) {
    return "Not a valid number!";
  }
  // The last digit decides, which stays exact for numbers of any length
  const isEven = Number(number.slice(-1)) % 2 === 0;
  return isEven ? `The number ${number} is even!` : `Oops, ${number} is odd!`;
};

function App() {
  const [input, setInput] = useState("");
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    setInput(event.target.value);
    // The old result no longer matches what is typed
    setMessage("");
  };

  // Runs on a click on Check and on Enter in the input
  const handleSubmit = (event) => {
    event.preventDefault();
    setMessage(getMessage(input));
  };

  return (
    <main className="card">
      <h1>Even or Odd Checker</h1>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="number"
          placeholder="Enter a number"
          aria-label="Number"
          autoComplete="off"
          value={input}
          onChange={handleChange}
        />
        <button type="submit">Check</button>
      </form>
      <div role="status">
        {message && <p className="message">{message}</p>}
      </div>
    </main>
  );
}

export default App;
