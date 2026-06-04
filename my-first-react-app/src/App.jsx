import "./App.css";

function App() {
  return (
    <>
      <div>
        <p>Hello There</p>
      </div>
      <Hello name="Alice" />
    </>
  );
}

function Hello({ name }) {
  return <div>Hello, {name}!</div>;
}
export default App;
