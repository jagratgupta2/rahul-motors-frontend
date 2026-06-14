import { useEffect, useState } from "react";
import API from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function AdminDashboard() {
  const [admin, setAdmin] = useState(null);

  const [stats, setStats] = useState({
    vehicles: 0,
    usedBikes: 0,
    enquiries: 0,
    contacts: 0,
  });

  useEffect(() => {
    const adminData = localStorage.getItem("admin");

    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }

    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/admin/stats", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setStats(res.data.stats);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100">

        {/* Header */}
        <div className="bg-red-700 text-white py-10 px-8">
          <div>
            <p className="uppercase tracking-[0.4em] text-yellow-300 text-sm">
              Dashboard
            </p>

            <h1
              className="text-5xl font-black"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              Admin Dashboard
            </h1>
          </div>
        </div>

        <div className="p-8">

          {/* Welcome */}
          {admin && (
            <div className="bg-white rounded-3xl shadow-md p-8 mb-8">
              <h2 className="text-3xl font-bold">
                Welcome, {admin.name}
              </h2>

              <p className="text-gray-600 mt-2">
                {admin.email}
              </p>
            </div>
          )}

          {/* Stats */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-6">

            <div className="bg-white p-8 rounded-3xl shadow-md">
              <p className="text-gray-500 mb-2">
                Vehicles
              </p>

              <h2 className="text-5xl font-black text-red-700">
                {stats.vehicles}
              </h2>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md">
              <p className="text-gray-500 mb-2">
                Used Bike Requests
              </p>

              <h2 className="text-5xl font-black text-green-600">
                {stats.usedBikes}
              </h2>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md">
              <p className="text-gray-500 mb-2">
                Enquiries
              </p>

              <h2 className="text-5xl font-black text-blue-600">
                {stats.enquiries}
              </h2>
            </div>

            <div className="bg-white p-8 rounded-3xl shadow-md">
              <p className="text-gray-500 mb-2">
                Contacts
              </p>

              <h2 className="text-5xl font-black text-purple-600">
                {stats.contacts}
              </h2>
            </div>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}