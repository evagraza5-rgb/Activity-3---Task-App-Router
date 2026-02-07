import { useState, useEffect } from "react";

export default function Home() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [details, setDetails] = useState("");
  const [date, setDate] = useState("");
  const [assignedUser, setAssignedUser] = useState("");

  // Sample users
  const users = [
    { id: 1, name: "King" },
    { id: 2, name: "Queen" },
    { id: 3, name: "Prince" },
  ];

  useEffect(() => {
    const stored = localStorage.getItem("tasks");
    if (stored) setTasks(JSON.parse(stored));
  }, []);

  const handleAddTask = (e) => {
    e.preventDefault();
    if (!title || !date || !details || !assignedUser) return;

    const newTask = {
      id: Date.now(),
      title,
      details,
      date,
      assignedUser,
    };

    const updatedTasks = [...tasks, newTask];
    setTasks(updatedTasks);
    localStorage.setItem("tasks", JSON.stringify(updatedTasks));

    setTitle("");
    setDetails("");
    setDate("");
    setAssignedUser("");
  };

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-extrabold text-[#A555EC] mb-6 text-center">
        Task App
      </h1>

      {/* Add Task Card */}
      <div className="bg-[#F3CCFF] p-6 rounded-2xl shadow max-w-lg mx-auto">
        <h2 className="text-3xl font-extrabold text-[#4B2A65] mb-6 text-center">
          Add a New Task
        </h2>

        <form onSubmit={handleAddTask} className="flex flex-col gap-4">
          <input
            type="text"
            placeholder="Task Title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            className="p-2 rounded border border-gray-300 font-sans"
          />

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            className="p-2 rounded border border-gray-300 font-sans"
          />

          <textarea
            placeholder="Task Details"
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            className="p-2 rounded border border-gray-300 font-sans"
          />

          {/* Assign to User */}
          <select
            value={assignedUser}
            onChange={(e) => setAssignedUser(e.target.value)}
            className="p-2 rounded border border-gray-300 font-sans"
          >
            <option value="">Assign to User</option>
            {users.map((user) => (
              <option key={user.id} value={user.name}>
                {user.name}
              </option>
            ))}
          </select>

          <button
            type="submit"
            className="bg-[#4B2A65] text-white px-4 py-2 rounded hover:bg-[#A555EC] transition mt-2"
          >
            Add Task
          </button>
        </form>
      </div>
    </div>
  );
}
