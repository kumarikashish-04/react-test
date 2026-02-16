import { useState, useEffect } from "react";

const useSearch = (data, key) => {
  const [query, setQuery] = useState("");
  const [filteredData, setFilteredData] = useState(data);

  useEffect(() => {
    const result = data.filter((item) =>
      item[key].toLowerCase().includes(query.toLowerCase())
    );
    setFilteredData(result);
  }, [query, data, key]);

  return { query, setQuery, filteredData };
};

export default useSearch;
