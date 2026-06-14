import { useEffect, useState } from "react";
import API from "../services/api";
import { Link } from "react-router-dom";
import AdminLayout from "../components/AdminLayout";

export default function AdminVehicles() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await API.get("/vehicles");
      setVehicles(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteVehicle = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this vehicle?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/vehicles/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      alert("Vehicle deleted successfully");

      fetchVehicles();
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Delete failed"
      );
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100">

        {/* Header */}
        <div className="bg-red-700 text-white py-10 px-8">
          <div className="flex justify-between items-center">

            <div>
              <p className="uppercase tracking-[0.4em] text-yellow-300 text-sm">
                Inventory Management
              </p>

              <h1
                className="text-5xl font-black"
                style={{
                  fontFamily: "Playfair Display",
                }}
              >
                Vehicles
              </h1>
            </div>

            <Link
              to="/admin/add-vehicle"
              className="bg-white text-red-700 px-6 py-3 rounded-xl font-semibold hover:bg-yellow-300 transition"
            >
              + Add Vehicle
            </Link>

          </div>
        </div>

        {/* Vehicles Grid */}
        <div className="p-8">

          {vehicles.length === 0 ? (
            <div className="bg-white p-10 rounded-3xl shadow-md text-center">
              <h2 className="text-2xl font-bold">
                No Vehicles Found
              </h2>

              <p className="text-gray-500 mt-2">
                Start by adding your first vehicle.
              </p>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-8">

              {vehicles.map((vehicle) => (
                <div
                  key={vehicle._id}
                  className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition"
                >

                  {/* Vehicle Image */}
                  {vehicle.images?.length > 0 ? (
                    <img
                      src={vehicle.images[0]}
                      alt={vehicle.name}
                      className="w-full h-60 object-cover"
                    />
                  ) : (
                    <div className="w-full h-60 bg-gray-200 flex items-center justify-center">
                      No Image
                    </div>
                  )}

                  <div className="p-6">

                    <span className="text-red-700 font-semibold">
                      {vehicle.brand}
                    </span>

                    <h2 className="text-2xl font-bold mt-2 mb-3">
                      {vehicle.name}
                    </h2>

                    <div className="space-y-2 text-gray-600">

                      <p>
                        <strong>Category:</strong>{" "}
                        {vehicle.category}
                      </p>

                      <p>
                        <strong>Year:</strong>{" "}
                        {vehicle.year}
                      </p>

                      <p className="text-red-700 text-2xl font-black">
                        ₹
                        {vehicle.price?.toLocaleString()}
                      </p>

                    </div>

                    {/* Actions */}
                    <div className="flex gap-3 mt-6">

                      <Link
                        to={`/admin/edit-vehicle/${vehicle._id}`}
                        className="flex-1 bg-blue-600 text-white text-center py-3 rounded-xl font-semibold hover:bg-blue-700 transition"
                      >
                        Edit
                      </Link>

                      <button
                        onClick={() =>
                          deleteVehicle(vehicle._id)
                        }
                        className="flex-1 bg-red-600 text-white py-3 rounded-xl font-semibold hover:bg-red-700 transition"
                      >
                        Delete
                      </button>

                    </div>

                  </div>

                </div>
              ))}

            </div>
          )}

        </div>

      </div>
    </AdminLayout>
  );
}