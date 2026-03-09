import Hobbies from "./hobbies";

function App() {
  const myHobbies = ["Reading", "Coding", "Cricket"];

  return (
    <div>
      <Hobbies hobbies={myHobbies} />
    </div>
  );
}

export default App;