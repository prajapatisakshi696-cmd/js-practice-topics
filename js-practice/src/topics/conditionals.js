import React from "react";

function App() {

  const isLoggedIn = true;

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Conditionals Output</h2>

      <p>{isLoggedIn ? "Welcome back!" : "Who are you?"}</p>

      <p>{isLoggedIn && "You are logged in!"}</p>

      <p>{isLoggedIn || "Please login first!"}</p>
    </div>
  );
}

export default App;

// What I learned:
  // 1. Ternary is short if-else.
  // 2. && tab value dikhata hai jab condition true ho.
  // 3. || tab value dikhata hai jab condition false ho.