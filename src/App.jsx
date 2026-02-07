import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import TaskList from "./pages/TaskList";
import TaskDetails from "./pages/TaskDetails";
import Users from "./pages/Users";
import About from "./pages/About";

export default function App() {
  return (
    <div className="min-h-screen bg-[#fde7d9]">
      <Navbar />

      <div className="py-10 px-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/tasks" element={<TaskList />} />
          <Route path="/tasks/:id" element={<TaskDetails />} />
          <Route path="/users" element={<Users />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </div>
  );
}
