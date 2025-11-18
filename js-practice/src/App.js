import React, { useState } from "react";

// Import all topic components
import functions from "./topics/functions";
import arrays from "./topics/arrays";
import objects from "./topics/objects";
import asyncs from "./topics/asyncs";
import conditionals from "./topics/conditionals";
import templateLiterals from "./topics/templateLiterals";
import modules from "./topics/modules";

function App() {
  const [topic, setTopic] = useState(null);

  return (
    <div style={{ padding: "20px" }}>
      <h1>JavaScript Practice Topics</h1>

      <div style={{ display: "flex", gap: "10px", marginBottom: "20px" }}>
        <button onClick={() => setTopic(() => functions)}>Functions</button>
        <button onClick={() => setTopic(() => arrays)}>Arrays</button>
        <button onClick={() => setTopic(() => objects)}>Objects</button>
        <button onClick={() => setTopic(() => asyncs)}>Asyncs</button>
        <button onClick={() => setTopic(() => conditionals)}>Conditionals</button>
        <button onClick={() => setTopic(() => templateLiterals)}>templateLiterals</button>
         <button onClick={() => setTopic(() => modules)}>modules</button>
      </div>

      <div style={{ marginTop: "20px" }}>
        {topic && React.createElement(topic)}
      </div>
    </div>
  );
}

export default App;