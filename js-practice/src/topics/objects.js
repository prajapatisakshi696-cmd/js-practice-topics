import React from "react";

function App() {

  const name = "Sakshi";
  const age = 20;

  // Shorthand Example
  const user1 = { name, age };

  // Destructuring Example
  const person = {
    fullName: "Sakshi Prajapati",
    course: "React",
    level: "Beginner",
  };

  const { fullName, course, level } = person;

  // Spread Example
  const info1 = { hobby: "Coding", city: "Delhi" };
  const merged = { ...person, ...info1, active: true };


  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Objects Output</h2>

      <h3>Shorthand Object:</h3>
      <p>{JSON.stringify(user1)}</p>

      <h3>Destructuring:</h3>
      <p>Name: {fullName}</p>
      <p>Course: {course}</p>
      <p>Level: {level}</p>

      <h3>Spread Operator Result:</h3>
      <p>{JSON.stringify(merged)}</p>
    </div>
  );
}

export default App;

// What I learned:
  // 1. Object shorthand me key=value same ho to short syntax use hota hai.
  // 2. Destructuring se object ke values direct variable me mil jati hain.
  // 3. Spread operator (...obj) se object copy/merge/overwrite ho sakta hai.