import { useEffect, useState } from "react";
import API from "../services/api";
import TaskForm from "../components/Taskform";
import TaskCard from "../components/Taskcard";
import Navbar from "../components/Navbar";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);

  const loadTasks = async () => {
    const res = await API.get("/tasks");
    setTasks(res.data);
  };

  useEffect(() => {
    loadTasks();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen flex justify-center py-10">
        <div className="w-full max-w-5xl px-5">

          <h1 className="text-5xl font-bold text-center text-white mb-10">
            📋 Task Dashboard
          </h1>

          <TaskForm refresh={loadTasks} />

          <div className="mt-8 space-y-5">
            {tasks.map((task) => (
              <TaskCard
                key={task._id}
                task={task}
                refresh={loadTasks}
              />
            ))}
          </div>

        </div>
      </div>
    </>
  );
}