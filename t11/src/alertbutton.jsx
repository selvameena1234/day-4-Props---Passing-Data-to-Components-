import React from "react";

function AlertButton(props) {
  return (
    <button onClick={props.showMessage}>
      Click Me
    </button>
  );
}

export default AlertButton;