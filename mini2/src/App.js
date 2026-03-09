import React from "react";
import TaskList from "./tasklist";

function App() {

  const tasks = ["Learn React", "Practice Coding", "Build Projects"];

  return (
    <div>
      <TaskList tasks={tasks} />
    </div>
  );
}

export default App;