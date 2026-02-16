import React from "react";
import useCharCount from "./components/useCharCount";
import CounterDisplay from "./components/CounterDisplay";

const App = () => {
  const limit = 50;
  const { text, remaining, handleChange } = useCharCount(limit);

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Live Character Counter</h2>
      <textarea
        value={text}
        onChange={handleChange}
        rows="4"
        style={{ width: "100%", padding: "10px" }}
        placeholder="Type your message..."
      />
      <CounterDisplay total={text.length} remaining={remaining} />
    </div>
  );
};

export default App;
