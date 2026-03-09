import React from "react";

function User(props) {
  return (
    <h3>
      Name: {props.name} Age: {props.age}
    </h3>
  );
}

export default User;