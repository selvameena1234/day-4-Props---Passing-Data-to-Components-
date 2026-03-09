import React from "react";
import ClickButton from "./clickbutton";

function App() {

  const handleClick = () => {
    console.log("Button Clicked");
  };

  return (
    <div>
      <h2>Click Counter</h2>
      <ClickButton onClick={handleClick} />
    </div>
  );
}

export default App;