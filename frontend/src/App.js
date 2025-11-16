import { useEffect, useState } from "react";

function App() {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/tasks")
      .then((res) => res.json())
      .then((data) => setTasks(data))
      .catch((err) => console.error(err));
  }, []);

  return (
    <div style={{ padding: "2rem", fontFamily: "sans-serif", background: "#111", color: "#f5f5f5", minHeight: "100vh" }}>
      <h1>Wikipediaan ja säähän liittyviä tehtäviä</h1>
      <div style={{ display: "grid", gap: "1rem", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))" }}>
        {tasks.map((task) => (
          <div
            key={task.id}
            style={{
              borderRadius: "12px",
              padding: "1rem",
              background: "#222",
              boxShadow: "0 4px 10px rgba(0,0,0,0.3)",
            }}
          >
            <h2>{task.title}</h2>
            <p style={{ fontSize: "0.9rem", lineHeight: 1.4 }}>
              {task.wikiSummary || "No Wikipedia summary"}
            </p>
            <p style={{ marginTop: "0.5rem", fontWeight: "bold" }}>
              Temperatura actual: {task.temperature} {task.unit}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;
