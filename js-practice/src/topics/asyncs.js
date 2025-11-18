import React, { useEffect, useState } from "react";

function App() {

  

  const [message1, setMessage1] = useState("");
  const [message2, setMessage2] = useState("");
  const [user, setUser] = useState(null);

  // Example 1: Promise .then()
  useEffect(() => {
    new Promise((resolve) => {
      setTimeout(() => resolve("Loaded using Promise (.then)"), 1000);
    }).then((res) => setMessage1(res));
  }, []);

  // Example 2: Async Await
  useEffect(() => {
    const loadData = async () => {
      const result = await new Promise((resolve) =>
        setTimeout(() => resolve("Loaded using Async/Await"), 1500)
      );
      setMessage2(result);
    };
    loadData();
  }, []);

  // Example 3: Fake API
  useEffect(() => {
    const getUser = async () => {
      const data = await new Promise((resolve) =>
        setTimeout(() => resolve({ name: "Sakshi", age: 20 }), 2000)
      );
      setUser(data);
    };
    getUser();
  }, []);

  return (
    <div style={{ padding: "20px", fontSize: "18px" }}>
      <h2>Async/Await Output</h2>

      <p>{message1}</p>
      <p>{message2}</p>

      <h3>Fake API Response:</h3>
      <p>{user ? JSON.stringify(user) : "Loading user..."}</p>
    </div>
  );
}

export default App;

// What I learned:
  // 1. Promise async code ko handle karta hai.
  // 2. .then() success handle karta hai, .catch() errors ke liye hota hai.
  // 3. async/await se code clean aur readable ban jata hai.
  // 4. React me API calls mostly async/await se karte hain.