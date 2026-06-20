import { useState } from "react";
import API from "../services/api";

export default function Taskform({ refresh }) {
  const [title, setTitle] = useState("");

  const addTask = async () => {
    if (!title.trim()) return;

    try {
      await API.post("/tasks", {
        title,
        description: title, // backend required fix (temporary safe)
      });

      setTitle("");
      refresh();
    } catch (error) {
      console.log("Error adding task:", error);
    }
  };

  return (
    <div className="bg-slate-900 p-6 rounded-2xl shadow-xl flex gap-4">

  <input
    value={title}
    onChange={(e) => setTitle(e.target.value)}
    placeholder="✨ Enter a new task..."
    className="
      flex-1
      h-14
      px-5
      rounded-xl
      bg-slate-800
      text-white
      text-lg
      border border-slate-700
      focus:outline-none
      focus:ring-2
      focus:ring-blue-500
    "
  />

  <button
    onClick={addTask}
    className="
      h-14
      px-8
      rounded-xl
      bg-blue-600
      hover:bg-blue-700
      text-white
      text-lg
      font-semibold
      transition
    "
  >
    Add Task
  </button>

</div>
  );
}
