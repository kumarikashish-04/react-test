import React from "react";
import useTemperature from "./components/useTemperature";
import TemperatureInput from "./components/TemperatureInput";

const App = () => {
  const { celsius, fahrenheit, handleCelsius, handleFahrenheit } = useTemperature();

  return (
    <div style={{ maxWidth: "400px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>Temperature Converter</h2>
      <TemperatureInput
        label="Celsius"
        value={celsius}
        onChange={handleCelsius}
      />
      <TemperatureInput
        label="Fahrenheit"
        value={fahrenheit}
        onChange={handleFahrenheit}
      />
    </div>
  );
};

export default App;
