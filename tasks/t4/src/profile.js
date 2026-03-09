import React from "react";

function Profile({ name, city }) {
  return (
    <div>
      <h3>Name: {name}</h3>
      <h3>City: {city}</h3>
    </div>
  );
}

export default Profile;