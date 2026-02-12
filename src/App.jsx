import React from "react";
import "./App.css";
import Hero from "./component/Hero";
import Navigation from "./component/Navigation"
import { preview } from "vite";

function App() {
 const [isGamestarted, setGameStarted] = useState(false)
 const startGame = () => {
   setGameStarted(prev => !prev);
 }
  return (
    <div>
      {isGamestarted ? <Gameplay /> : <Navigation />}
    </div>
  );
}

export default App;
