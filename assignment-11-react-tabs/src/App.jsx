import React, { useState } from "react";

function App() {
  const [activePage, setActivePage] = useState("home");

  const renderContent = () => {
    if (activePage === "home") {
      return <p>This is the Home page.</p>;
    }
    if (activePage === "about") {
      return <p>This is the About page.</p>;
    }
    if (activePage === "contact") {
      return <p>This is the Contact page.</p>;
    }
    return null;
  };

  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1>Assignment 11 - Simple Tabs</h1>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setActivePage("home")}>Home</button>
        <button onClick={() => setActivePage("about")} style={{ marginLeft: "10px" }}>
          About
        </button>
        <button onClick={() => setActivePage("contact")} style={{ marginLeft: "10px" }}>
          Contact
        </button>
      </div>
      <div>{renderContent()}</div>
    </div>
  );
}

export default App;

