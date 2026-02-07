import { Link, Outlet } from "react-router-dom";

export default function Users() {
  const users = [
    { id: 1, name: "Vrin" },
    { id: 2, name: "Eli" },
    { id: 3, name: "Ula" },
    { id: 4, name: "Biscoff" },
  ];

  return (
    <div className="px-4 py-6">
      <h1 className="text-3xl font-extrabold text-[#4B2A65] mb-6 text-center">
        Users
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {users.map((user) => (
          <Link
            key={user.id}
            to={`/users/${user.id}`}
            className="bg-[#F3CCFF] p-6 rounded-2xl shadow hover:shadow-lg transition flex flex-col items-center justify-center text-center cursor-pointer"
          >
            <div className="text-2xl font-bold text-[#A555EC] mb-2">{user.name}</div>
            <div className="text-sm text-[#4B2A65] font-semibold">
              View Details
            </div>
          </Link>
        ))}
      </div>

      
      <Outlet context={{ users }} />
    </div>
  );
}
