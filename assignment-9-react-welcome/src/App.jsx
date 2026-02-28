import React from "react";

// simple functional component
function Welcome() {
  return <h1>Welcome to My Internship</h1>;
}

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <Welcome />
    </div>
  );
}

export default App;

