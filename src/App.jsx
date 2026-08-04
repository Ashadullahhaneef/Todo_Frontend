import { useState } from "react";
import "./App.css";
import { routes, route } from "react-router-dom";

function App() {
  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <routes>
        <route to="/login">Login</route>
        <route to="/signup">Signup</route>
      </routes>
    </div>
  );
}

export default App;
