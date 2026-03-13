import React from "react";
import './App.css';
import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

import Dashboard from "./pages/Dashboard";
import CreateStation from "./pages/CreateStation";

function App() {
  return (
    <BrowserRouter>
      <nav className="bg-gray-900 text-white p-4 flex justify-between">
        <Link to="/">Dashboard</Link>
        <Link to="/create">Add Station</Link>
      </nav>

      <Routes>
        <Route path="/" element={<Dashboard />} />
        <Route path="/create" element={<CreateStation />} />
      </Routes>

    </BrowserRouter>
  );
}

export default App;
