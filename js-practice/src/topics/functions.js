import React from "react";

export default function FunctionsTopic() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>JavaScript Functions</h2>

      <p>
        A function is a reusable block of code designed to perform a specific
        task. Functions improve code reusability and readability.
      </p>

      <h3>Function Syntax:</h3>
      <pre>{`
function add(a, b) {
  return a + b;
}

console.log(add(5, 10));  // Output: 15
`}</pre>

      <h3>Arrow Function:</h3>
      <pre>{`
const multiply = (a, b) => {
  return a * b;
};

console.log(multiply(3, 4));  // Output: 12
`}</pre>
    </div>
  );
}

// What I learned:
// 1. Functions help in code reusability.
// 2. Functions can take parameters and return values.
// 3. Arrow functions provide a concise syntax for writing functions.