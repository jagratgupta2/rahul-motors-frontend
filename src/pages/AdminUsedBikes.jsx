import { useEffect, useState } from "react";
import API from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function AdminUsedBikes() {
  const [usedBikes, setUsedBikes] = useState([]);

  useEffect(() => {
    fetchUsedBikes();
  }, []);

  const fetchUsedBikes = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/used-bikes", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setUsedBikes(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteBike = async (id) => {
    if (!window.confirm("Delete this request?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/used-bikes/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchUsedBikes();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-4xl font-black mb-8">
          Used Bike Requests
        </h1>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {usedBikes.map((bike) => (
            <div
              key={bike._id}
              className="bg-white rounded-3xl shadow-md overflow-hidden"
            >
              {bike.images?.[0] && (
                <img
                  src={bike.images[0]}
                  alt=""
                  className="w-full h-56 object-cover"
                />
              )}

              <div className="p-6">
                <h2 className="text-2xl font-bold">
                  {bike.vehicleName}
                </h2>

                <p>{bike.ownerName}</p>
                <p>{bike.phone}</p>
                <p>{bike.brand}</p>
                <p>{bike.year}</p>

                <p className="text-green-600 font-bold text-xl mt-3">
                  ₹{bike.expectedPrice?.toLocaleString()}
                </p>

                <button
                  onClick={() => deleteBike(bike._id)}
                  className="mt-5 w-full bg-red-600 text-white py-3 rounded-xl"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </AdminLayout>
  );
}