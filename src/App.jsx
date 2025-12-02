import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "tailwindcss";
import "./App.css";
import MilionerzyGame from "./game/milionerzy/Game.jsx";
import Dashboard from "./dashboard/Dashboard.jsx";
import Home from "./home/Home.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Dashboard />}>
          <Route index element={<Home />} />
          <Route path="gry" element={<MilionerzyGame />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
