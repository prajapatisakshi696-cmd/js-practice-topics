import React from "react";

function App() {

  

  const numbers = [1, 2, 3, 4, 5];

  // map example: double every number
  const doubled = numbers.map(num => num * 2);

  // filter example: even numbers only
  const even = numbers.filter(num => num % 2 === 0);

  // reduce example: sum of all numbers
  const sum = numbers.reduce((acc, num) => acc + num, 0);

  const names = ["Sakshi", "Reena", "John", "Jiya"];

  // remove names starting with J
  const filteredNames = names.filter(name => !name.startsWith("J"));

  // uppercase names
  const upperNames = names.map(name => name.toUpperCase());


  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Array Methods Output</h2>

      <h3>Original Numbers:</h3>
      <p>{numbers.join(", ")}</p>

      <h3>Doubled Numbers (.map):</h3>
      <p>{doubled.join(", ")}</p>

      <h3>Even Numbers (.filter):</h3>
      <p>{even.join(", ")}</p>

      <h3>Sum (.reduce):</h3>
      <p>{sum}</p>

      <h3>Names:</h3>
      <p>{names.join(", ")}</p>

      <h3>Names Without J (.filter):</h3>
      <p>{filteredNames.join(", ")}</p>

      <h3>Uppercase Names (.map):</h3>
      <p>{upperNames.join(", ")}</p>
    </div>
  );
}

export default App;

// What I learned:
  // 1. .map() har element ko transform karta hai aur naya array return karta hai.
  // 2. .filter() sirf wahi elements deta hai jo condition pass karte hain.
  // 3. .reduce() pure array ko ek single value me convert karta hai (sum, count, etc).