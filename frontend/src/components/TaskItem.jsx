import API from "../services/api";

export default function TaskItem({ task, refresh }) {
  const toggle = async () => {
    await API.put(`/tasks/${task._id}`, {
      completed: !task.completed,
    });
    refresh();
  };

  const remove = async () => {
    await API.delete(`/tasks/${task._id}`);
    refresh();
  };

  return (
    <div style={{ margin: "8px 0" }}>
      <span
        onClick={toggle}
        style={{
          cursor: "pointer",
          textDecoration: task.completed ? "line-through" : "none",
        }}
      >
        {task.title}
      </span>

      <button onClick={remove} style={{ marginLeft: "10px" }}>
        ❌
      </button>
    </div>
  );
}