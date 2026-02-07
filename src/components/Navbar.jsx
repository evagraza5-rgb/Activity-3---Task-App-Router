import { NavLink } from "react-router-dom";

export default function Navbar() {
  const linkClasses =
    "font-bold text-lg text-white px-4 py-2 rounded hover:bg-[#D09CFA] hover:text-[#4B2A65] transition";

  return (
    <nav className="bg-[#A555EC] shadow-md p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center flex-wrap">
        {/* App Title */}
        <div className="text-2xl font-extrabold text-white">
          TaskApp
        </div>

        {/* Links */}
        <div className="flex gap-4 mt-2 md:mt-0">
          <NavLink to="/" className={linkClasses}>
            Home
          </NavLink>
          <NavLink to="/tasks" className={linkClasses}>
            Tasks
          </NavLink>
          <NavLink to="/users" className={linkClasses}>
            Users
          </NavLink>
          <NavLink to="/about" className={linkClasses}>
            About
          </NavLink>
        </div>
      </div>
    </nav>
  );
}
