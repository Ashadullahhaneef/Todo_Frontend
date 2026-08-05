import { useState } from "react";
import "./App.css";
import { Login } from "./pages/Login";
import { Signup } from "./pages/Signup";
import { Dashboard } from "./pages/Dashboard";
import { Routes, Route } from "react-router-dom";
import { PrivateRoute } from "./components/core/Auth/PrivateRoute";


function App() {
  return (
    <div className="min-h-screen bg-gray-800 text-white">
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
