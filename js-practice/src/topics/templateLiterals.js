import React from "react";

function App() {
  const name = "Sakshi";
  const age = 20;

  const message = `My name is ${name} and I am ${age} years old.`;
  const marks = 85;

  const result = `You have ${marks > 40 ? "passed" : "failed"} the exam.`;

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Template Literals Output</h2>
      <p>{message}</p>
      <p>{result}</p>
    </div>
  );
}

export default App;

// What I learned:
  // 1. Template literals string banane ka modern tarika hai.
  // 2. ${} ke andar variables aur expressions likh sakte hain.
  // 3. React me dynamic text ke liye bahut useful hote hain.