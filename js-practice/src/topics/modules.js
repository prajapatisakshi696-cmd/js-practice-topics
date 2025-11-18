import React from "react";

export default function ModulesTopic() {
  return (
    <div style={{ padding: "20px" }}>
      <h2>JavaScript Modules</h2>

      <p>
        JavaScript modules allow you to break your code into separate files.
        Modules help in organizing and maintaining large applications.
      </p>

      <h3>Export Example:</h3>
      <pre>{`
export function add(a, b) {
  return a + b;
}

export const pi = 3.14;
`}</pre>

      <h3>Import Example:</h3>
      <pre>{`
import { add, pi } from "./math.js";

console.log(add(2, 3));  // Output: 5
console.log(pi);         // Output: 3.14
`}</pre>
    </div>
  );
}

// What I learned:
// 1. Modules help in code organization.
// 2. Use 'export' to make functions/variables available outside the module.
// 3. Use 'import' to bring in functions/variables from other modules.