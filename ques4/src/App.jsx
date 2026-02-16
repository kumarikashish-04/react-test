import React, { useState, useRef, useEffect } from "react";

const App = () => {
  const [messages, setMessages] = useState([]);
  const [focusCount, setFocusCount] = useState(0);
  const inputRef = useRef(null);
  const historyRef = useRef([]);
  const currentValueRef = useRef("");

  const handleFocus = () => {
    setFocusCount((prev) => prev + 1);
  };

  const handleChange = (e) => {
    currentValueRef.current = e.target.value;
  };

  const handleSubmit = () => {
    const value = currentValueRef.current.trim();
    if (value !== "") {
      setMessages((prev) => [...prev, value]);
      historyRef.current.push(value);
      currentValueRef.current = "";
      if (inputRef.current) inputRef.current.value = "";
    }
  };

  const handleFocusButton = () => {
    if (inputRef.current) inputRef.current.focus();
  };

  useEffect(() => {}, [messages]);

  return (
    <div style={{ maxWidth: "600px", margin: "40px auto", fontFamily: "serif" }}>
      <h1>Focus Tracker & Message History</h1>

      <input
        type="text"
        ref={inputRef}
        onFocus={handleFocus}
        onChange={handleChange}
        placeholder="Type message..."
        style={{ padding: "5px", marginRight: "10px" }}
      />

      <button onClick={handleSubmit} style={{ marginRight: "10px" }}>
        Submit
      </button>

      <button onClick={handleFocusButton}>
        Focus Input
      </button>

      <p>Focus count: {focusCount}</p>

      <h3>Messages:</h3>
      {messages.map((msg, index) => (
        <p key={index}>- {msg}</p>
      ))}

      <p>
        <strong>History in Ref (no re-render):</strong>{" "}
        {historyRef.current.join(", ")}
      </p>
    </div>
  );
};

export default App;
