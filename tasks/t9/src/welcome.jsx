import React from "react";

function Welcome(props) {
  return (
    <div>
      {props.name ? <h2>Welcome, {props.name}</h2> : <h2>Welcome, Guest</h2>}
    </div>
  );
}

export default Welcome;