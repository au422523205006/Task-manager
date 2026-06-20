export default function Navbar({ filter, setFilter }) {
  return (
    <nav
      style={{
        background: "#111827",
        color: "white",
        padding: "12px 20px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <h2 style={{ margin: 0 }}>Task Manager</h2>

      <div style={{ display: "flex", gap: "10px" }}>
        <button
          onClick={() => setFilter("all")}
          style={{
            background: filter === "all" ? "#2563eb" : "transparent",
            color: "white",
            border: "1px solid #374151",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          All
        </button>

        <button
          onClick={() => setFilter("pending")}
          style={{
            background: filter === "pending" ? "#2563eb" : "transparent",
            color: "white",
            border: "1px solid #374151",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          Pending
        </button>

        <button
          onClick={() => setFilter("completed")}
          style={{
            background: filter === "completed" ? "#2563eb" : "transparent",
            color: "white",
            border: "1px solid #374151",
            padding: "5px 10px",
            cursor: "pointer",
          }}
        >
          Completed
        </button>
      </div>
    </nav>
  );
}