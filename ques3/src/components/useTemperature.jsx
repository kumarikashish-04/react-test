import { useState } from "react";

const useTemperature = () => {
  const [celsius, setCelsius] = useState("");
  const [fahrenheit, setFahrenheit] = useState("");

  const computedFahrenheit =
  celsius !== ""
    ? ((parseFloat(celsius) * 9) / 5 + 32).toFixed(2)
    : "";

const computedCelsius =
  fahrenheit !== ""
    ? (((parseFloat(fahrenheit) - 32) * 5) / 9).toFixed(2)
    : "";

  const handleCelsius = (e) => {
    setCelsius(e.target.value);
    setFahrenheit("");
  };

  const handleFahrenheit = (e) => {
    setFahrenheit(e.target.value);
    setCelsius("");
  };

  return { 
    celsius: celsius || computedCelsius, 
    fahrenheit: fahrenheit || computedFahrenheit, 
    handleCelsius, 
    handleFahrenheit 
  };
};

export default useTemperature;
