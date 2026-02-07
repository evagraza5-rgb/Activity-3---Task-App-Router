import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";

export default function TaskDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [task, setTask] = useState(null);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const found = tasks.find((t) => t.id === Number(id));
    if (!found) return navigate("/tasks");
    setTask(found);
    setTitle(found.title);
    setDetails(found.details);
    setDate(found.date);
  }, [id, navigate]);

  const handleUpdate = (e) => {
    e.preventDefault();
    const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    const updated = tasks.map((t) =>
      t.id === task.id ? { ...t, title, details, date } : t
    );
    localStorage.setItem("tasks", JSON.stringify(updated));
    navigate("/tasks");
  };

  return (
    <div className="px-4 py-6">
      <div className="max-w-lg mx-auto bg-[#A555EC] p-6 rounded-xl shadow">
        <h1 className="text-2xl font-sans font-bold text-[#FFFFD0] mb-4">
          Edit Task
        </h1>
        <form onSubmit={handleUpdate} className="flex flex-col gap-4">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Task Title"
            className="p-2 rounded border border-gray-300 font-sans"
          />
          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 rounded border border-gray-300 font-sans"
          />
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder="Task Details"
            className="p-2 rounded border border-gray-300 font-sans"
          />
          <div className="flex gap-2">
            <button
              type="submit"
              className="bg-[#4B2A65] text-white px-4 py-2 rounded hover:bg-[#D09CFA] transition"
            >
              Update
            </button>
            <button
              type="button"
              onClick={() => navigate("/tasks")}
              className="bg-gray-700 text-white px-4 py-2 rounded hover:bg-gray-800 transition"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
