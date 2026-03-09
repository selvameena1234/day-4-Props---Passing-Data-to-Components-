import React from "react";

function UserDetails(props) {
  const { name, email, phone } = props.user;

  return (
    <div>
      <h3>User Details</h3>
      <p>Name: {name}</p>
      <p>Email: {email}</p>
      <p>Phone: {phone}</p>
    </div>
  );
}

export default UserDetails;