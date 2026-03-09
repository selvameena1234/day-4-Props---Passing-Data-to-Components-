import React from "react";

function Hobbies(props) {
  return (
    <div>
      <h3>Hobbies</h3>
      <ul>
        {props.hobbies.map((hobby, index) => (
          <li key={index}>{hobby}</li>
        ))}
      </ul>
    </div>
  );
}

export default Hobbies;