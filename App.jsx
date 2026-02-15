import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import { useState } from "react";
import Home from "./Home.jsx";
import History from "./History.jsx";
import Dashboard from "./Dashboard.jsx";

function App() {
  // Shared state for email checks
  const [history, setHistory] = useState([]);
  const [darkMode, setDarkMode] = useState(false);

  // Add email to history with result and date
  const addToHistory = (email, result) => {
    const today = new Date();
    const dateStr = today.toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
    });
    setHistory((prev) => [...prev, { email, result, date: dateStr }]);
  };

  // Clear history
  const clearHistory = () => {
    setHistory([]);
  };

  // Toggle dark/light mode
  const toggleMode = () => {
    setDarkMode((prev) => !prev);
    document.body.classList.toggle("dark", !darkMode);
    document.body.classList.toggle("light", darkMode);
  };

  return (
    <BrowserRouter>
      <div className="header">
        <h2>Email Checker</h2>
        <nav>
          <Link to="/">Home</Link>
          <Link to="/history">History</Link>
          <Link to="/dashboard">Dashboard</Link>
          <button className="mode-btn" onClick={toggleMode}>
            {darkMode ? "Light Mode" : "Dark Mode"}
          </button>
        </nav>
      </div>

      <Routes>
        <Route path="/" element={<Home addToHistory={addToHistory} />} />
        <Route
          path="/history"
          element={<History history={history} clearHistory={clearHistory} />}
        />
        <Route path="/dashboard" element={<Dashboard history={history} />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
