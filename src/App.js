import React, { useState } from "react";
import Login from "./components/Login";
import Dashboard from "./components/Dashboard";
import "./App.css";

const STORAGE_KEY = "products";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [popupMessage, setPopupMessage] = useState("");

  const [products, setProducts] = useState(() => {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
    return Array.isArray(data) ? data : [];
  });

  const handleLogin = (userName) => {
    setIsLoggedIn(true);
    setPopupMessage(`Welcome ${userName || "User"}! Login successful.`);
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    setPopupMessage("");
  };

  const updateProducts = (updater) => {
    setProducts((prev) => {
      const next = typeof updater === "function" ? updater(prev) : updater;
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      return next;
    });
  };

  return (
    <div className="app-shell">
      {isLoggedIn ? (
        <Dashboard
          products={products}
          setProducts={updateProducts}
          onLogout={handleLogout}
          popupMessage={popupMessage}
          onClosePopup={() => setPopupMessage("")}
        />
      ) : (
        <Login onLogin={handleLogin} />
      )}
      <span className="project-mark">@MIET</span>
    </div>
  );
}

export default App;