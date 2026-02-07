import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

export default function AllTasks() {
  const [tasks, setTasks] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  const handleDelete = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
    localStorage.setItem("tasks", JSON.stringify(updated));
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-extrabold text-[#4B2A65] mb-6 text-center">
        Tasks
      </h1>

      {tasks.length === 0 ? (
        <p className="text-gray-700 text-center">No tasks yet.</p>
      ) : (
        <div className="grid md:grid-cols-2 gap-4">
          {tasks.map((task) => (
            <div
              key={task.id}
              onClick={() => navigate(`/tasks/${task.id}`)}
              className="bg-[#D09CFA] p-4 rounded-xl shadow cursor-pointer hover:shadow-lg transition"
            >
              <h3 className="font-sans font-bold text-xl text-[#4B2A65]">
                {task.title}
              </h3>
              <p className="text-gray-800 mt-1 font-sans">{task.details}</p>
              <p className="text-sm text-gray-600 mt-1 font-sans">
                Date: {task.date}
              </p>
              <p className="text-sm font-semibold mt-1 text-[#4B2A65]">
                Assigned to: {task.assignedUser || "Unassigned"}
              </p>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(task.id);
                }}
                className="bg-red-500 text-white px-3 py-1 rounded mt-2 hover:bg-red-600 transition"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
