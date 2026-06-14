import { Link } from "react-router-dom";

export default function AdminSidebar() {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    window.location.href = "/admin/login";
  };

  return (
    <div className="w-72 min-h-screen bg-gray-950 text-white p-6">

      <div className="mb-10">
        <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs">
          Tulsi's
        </p>

        <h1
          className="text-3xl font-black mt-2"
          style={{
            fontFamily: "Playfair Display",
          }}
        >
          Rahul Motors
        </h1>

        <p className="text-gray-400 mt-1">
          Admin Panel
        </p>
      </div>

      <nav className="flex flex-col gap-3">

        <Link
          to="/admin/dashboard"
          className="px-4 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Dashboard
        </Link>

        <Link
          to="/admin/vehicles"
          className="px-4 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Vehicles
        </Link>

        <Link
          to="/admin/used-bikes"
          className="px-4 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Used Bikes
        </Link>

        <Link
          to="/admin/enquiries"
          className="px-4 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Enquiries
        </Link>

        <Link
          to="/admin/contacts"
          className="px-4 py-3 rounded-xl hover:bg-red-700 transition"
        >
          Contacts
        </Link>

      </nav>

      <button
        onClick={logout}
        className="mt-10 w-full bg-red-700 py-3 rounded-xl font-semibold hover:bg-red-800 transition"
      >
        Logout
      </button>

    </div>
  );
}