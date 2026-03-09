import UserDetails from "./userdetail";

function App() {
  const user = {
    name: "Selva",
    email: "selva@gmail.com",
    phone: "9876543210"
  };

  return (
    <div>
      <UserDetails user={user} />
    </div>
  );
}

export default App;