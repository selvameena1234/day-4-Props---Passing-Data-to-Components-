import React from "react";
import Child1 from "./child1";
import Child2 from "./child2";

function Parent() {

  const text = "Hello from Parent Component";

  return (
    <div>
      <Child1 message={text} />
      <Child2 message={text} />
    </div>
  );
}

export default Parent;