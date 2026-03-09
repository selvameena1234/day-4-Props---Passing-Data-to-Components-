import React from "react";

function ColoredText(props) {
  return (
    <h2 style={{ color: props.color }}>
      This text color is dynamic
    </h2>
  );
}

export default ColoredText;