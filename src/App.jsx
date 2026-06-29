import { useState } from "react";
import "./App.css";

function App() {
  const [greeting, setGreeting] = useState("Greeting Message");
  const [inputText, setInputText] = useState("");

  const handleUpdateClick = () => {
    if (inputText.trim() !== "") {
      setGreeting(inputText);
      setInputText("");
    }
  };

  return (
    <div className="App">
      <div className="greeting-container">{greeting}</div>
      
      <div className="input-container">
        <label htmlFor="greeting-message">New Greeting Message</label>
        <input 
          id="greeting-message" 
          type="text" 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
        />
      </div>

      <div className="buttons">
        <button onClick={handleUpdateClick}>Update text</button>
      </div>
    </div>
  );
}

export default App;
