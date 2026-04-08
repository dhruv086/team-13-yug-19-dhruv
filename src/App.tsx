import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Counter App</h1>

      <button
        onClick={() => setCount(count + 1)}
        style={{
          padding: "10px",
          background: "blue",
          color: "white",
          borderRadius: "8px",
          border: "none",
          fontSize: "16px",
        }}
      >
        Count: {count}
      </button>
    </>
  );
}

export default App;
