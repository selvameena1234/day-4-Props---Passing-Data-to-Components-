import React from "react";

function UserName({ name = "Guest" }) {
  return <h2>Hello, {name}</h2>;
}

export default UserName;