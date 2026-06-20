import API from "../services/api";

export default function Taskcard({ task, refresh }) {
  const deleteTask = async () => {
    try {
      await API.delete(`/tasks/${task._id}`);
      refresh();
    } catch (error) {
      console.log("Delete Error:", error);
    }
  };

  const toggleStatus = async () => {
    try {
      await API.put(`/tasks/${task._id}`, {
        title: task.title,
        description: task.description,
        status:
          task.status === "Completed"
            ? "Pending"
            : "Completed",
      });

      refresh();
    } catch (error) {
      console.log("Status Error:", error);
    }
  };

  const editTask = async () => {
    const newTitle = prompt("Edit Task", task.title);

    if (!newTitle || !newTitle.trim()) return;

    try {
      await API.put(`/tasks/${task._id}`, {
        title: newTitle,
        description: task.description,
        status: task.status,
      });

      refresh();
    } catch (error) {
      console.log("Edit Error:", error);
    }
  };

  return (
    <div
      className="
        bg-slate-800
        border border-slate-700
        p-8
        rounded-2xl
        shadow-lg
        hover:shadow-2xl
        hover:scale-[1.02]
        transition-all
        duration-300
        flex
        justify-between
        items-center
        mb-4
      "
    >

      {/* Left Side */}
      <div>
        <h2 className="text-white text-2xl font-bold">
          {task.title}
        </h2>

        <p className="text-gray-400 mt-2 text-base">
          {task.description}
        </p>

        <span
          className={`mt-4 inline-block px-6 py-3 text-lg font-semiboldrounded-full text-sm font-bold ${
            task.status === "Completed"
              ? "bg-green-500/20 text-green-400 border border-green-500"
              : "bg-yellow-500/20 text-yellow-300 border border-yellow-500"
          }`}
        >
          {task.status === "Completed"
            ? "✅ Completed"
            : "⏳ Pending"}
        </span>
      </div>

      {/* Right Side Buttons */}
      <div className="flex gap-3">
        <button
          onClick={toggleStatus}
          className="
            px-10
            py-4  
            rounded-xl
            bg-green-600
            hover:bg-green-700
            text-white
            font-bold
            transition
          "
        >
          ✓ Toggle
        </button>

        <button
          onClick={editTask}
          className="
            px-8
            py-4
             rounded-xl
            bg-blue-600
            hover:bg-blue-700
            text-white
            font-bold
            transition
          "
        >
          ✏ Edit
        </button>

        <button
          onClick={deleteTask}
          className="
            px-8
            py-4
            rounded-xl
            bg-red-600
            hover:bg-red-700
            text-white
            font-bold
            transition
          "
        >
          🗑 Delete
        </button>
      </div>
    </div>
  );
}