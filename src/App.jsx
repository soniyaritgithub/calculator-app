import  { useState } from "react";
import "./App.css";

function App() {
  const [input, setInput] = useState("");

  const handleClick = (value) => {
    setInput(input + value);
  };

  const clearInput = () => {
    setInput("");
  };

  const deleteLast = () => {
    setInput(input.slice(0, -1));
  };

 const calculateResult = () => {
  try {
   
    const result = new Function("return " + input)();
    setInput(result.toString());
  } catch {
    setInput("Error");
  }
};

  return (
    <div className="app">
      <div className="calculator">
        <h1>✨ Calculator</h1>

        <input type="text" value={input} readOnly />

        <div className="buttons">
          <button className="special" onClick={clearInput}>
            AC
          </button>

          <button className="special" onClick={deleteLast}>
            DEL
          </button>

          <button className="operator" onClick={() => handleClick("%")}>
            %
          </button>

          <button className="operator" onClick={() => handleClick("/")}>
            /
          </button>

          <button onClick={() => handleClick("7")}>7</button>
          <button onClick={() => handleClick("8")}>8</button>
          <button onClick={() => handleClick("9")}>9</button>

          <button className="operator" onClick={() => handleClick("*")}>
            ×
          </button>

          <button onClick={() => handleClick("4")}>4</button>
          <button onClick={() => handleClick("5")}>5</button>
          <button onClick={() => handleClick("6")}>6</button>

          <button className="operator" onClick={() => handleClick("-")}>
            −
          </button>

          <button onClick={() => handleClick("1")}>1</button>
          <button onClick={() => handleClick("2")}>2</button>
          <button onClick={() => handleClick("3")}>3</button>

          <button className="operator" onClick={() => handleClick("+")}>
            +
          </button>

          <button onClick={() => handleClick("0")}>0</button>
          <button onClick={() => handleClick(".")}>.</button>

          <button className="equal" onClick={calculateResult}>
            =
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;