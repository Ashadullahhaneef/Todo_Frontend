import { useState } from "react";
import reactLogo from "./assets/react.svg";
import viteLogo from "./assets/vite.svg";
import heroImg from "./assets/hero.png";
import "./App.css";
import { routes, route } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <routes></routes>
    </div>
  );
}

export default App;
