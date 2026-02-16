import React, { useState } from "react";
import SearchBar from "./components/SearchBar";
import UserList from "./components/UserList";
import useSearch from "./components/UseSearch";

const App = () => {
  const [users] = useState([
    { id: 1, name: "Laptop", price: 50000 },
    { id: 2, name: "Mobile", price: 20000 },
    { id: 3, name: "Tablet", price: 15000 },
    { id: 4, name: "Keyboard", price: 1000 },
    { id: 5, name: "Mouse", price: 500 }
  ]);

  const { query, setQuery, filteredData } = useSearch(users, "name");

  return (
    <div style={{ maxWidth: "500px", margin: "50px auto", fontFamily: "Arial" }}>
      <h2>User Directory</h2>
      <SearchBar query={query} setQuery={setQuery} />
      <p>Total Users: {filteredData.length}</p>
      <UserList users={filteredData} />
    </div>
  );
};

export default App;
