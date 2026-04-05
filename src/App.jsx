import { useState } from "react";
import "./App.css";

import TopNavigationBar from "./components/TopNavigationBar.jsx";
import Dashboard from "./pages/Dashboard.jsx";

function App() {
  return (
    <div className="min-h-screen">
      <TopNavigationBar />
      <Dashboard />
    </div>
  );
}

export default App;
