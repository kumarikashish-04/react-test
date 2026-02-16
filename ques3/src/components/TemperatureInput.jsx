import React from "react";

const TemperatureInput = ({ label, value, onChange }) => {
  return (
    <div style={{ marginBottom: "20px" }}>
      <label>{label}</label>
      <input
        type="number"
        value={value}
        onChange={onChange}
        style={{ width: "100%", padding: "8px", marginTop: "5px" }}
      />
    </div>
  );
};

export default TemperatureInput;
