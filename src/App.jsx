import { useState } from "react";
import "./App.css";

function App({ username, btnText }) {
  let [counter, setCounter] = useState(15);
  const addValue = () => {
    //counter = counter + 1; // This is not the correct way to update state in React

    if (counter < 20) {
      setCounter(counter + 1);
    }
  };
  const removeValue = () => {
    if (counter > 0) {
      setCounter(counter - 1);
    }
  };

  return (
    <>
      <h1>Hello World!</h1>

      <h3>
        Use this Counter: {username || "Alice"}! {btnText || "Click the button"}
      </h3>

      <h4>Counter: {counter}</h4>
      <button className="counter" onClick={addValue}>
        Increment: {counter}
      </button>
      <button className="counter" onClick={removeValue}>
        Decrement: {counter}
      </button>
    </>
  );
}

export default App;
