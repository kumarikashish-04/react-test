import { useState, useEffect } from "react";

const useCharCount = (limit) => {
  const [text, setText] = useState("");
  const [remaining, setRemaining] = useState(limit);

  useEffect(() => {
    setRemaining(limit - text.length);
  }, [text, limit]);

  const handleChange = (e) => {
    const value = e.target.value;
    if (value.length <= limit) {
      setText(value);
    }
  };

  return { text, remaining, handleChange };
};

export default useCharCount;
