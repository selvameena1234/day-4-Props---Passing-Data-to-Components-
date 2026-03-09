import AlertButton from "./alertbutton";

function App() {

  const showAlert = () => {
    alert("Button Clicked!");
  };

  return (
    <div>
      <AlertButton showMessage={showAlert} />
    </div>
  );
}

export default App;