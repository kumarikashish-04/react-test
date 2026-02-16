import React from "react";

const CounterDisplay = ({ total, remaining }) => {
  return (
    <div>
      <p>Total Characters: {total}</p>
      <p>Remaining Characters: {remaining}</p>
      {remaining <= 10 && (
        <p style={{ color: "red" }}>Warning: Only {remaining} characters left</p>
      )}
    </div>
  );
};

export default CounterDisplay;
