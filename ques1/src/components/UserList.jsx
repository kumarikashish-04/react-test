import React from "react";

const UserList = ({ users }) => {
  return (
    <div>
      {users.map((user) => (
        <div
          key={user.id}
          style={{
            padding: "10px",
            border: "1px solid #ddd",
            marginBottom: "10px",
            borderRadius: "5px",
            display:"flex",
            
            justifyContent:"space-between"
            // flexDirection:"column",
          }}
        >
          <h4>{user.name}</h4>
          <p>₹ {user.price}</p>
        </div>
      ))}
    </div>
  );
};

export default UserList;
