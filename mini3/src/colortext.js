import React from "react";

function ColorText({ text, color }) {
  return (
    <h2 style={{ color: color }}>
      {text}
    </h2>
  );
}

export default ColorText;