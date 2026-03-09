import React from "react";

function Profile({ name = "Unknown", age = "N/A", city = "Not Provided" }) {
  return (
    <div>
      <h2>Profile Card</h2>
      <p>Name: {name}</p>
      <p>Age: {age}</p>
      <p>City: {city}</p>
    </div>
  );
}

export default Profile;