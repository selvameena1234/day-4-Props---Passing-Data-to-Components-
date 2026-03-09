import React from "react";

function ClickButton({ onClick }) {
  return (
    <button onClick={onClick}>
      Click Me
    </button>
  );
}

export default ClickButton;