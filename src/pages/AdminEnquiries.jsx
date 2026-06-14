import { useEffect, useState } from "react";
import API from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function AdminEnquiries() {
  const [enquiries, setEnquiries] = useState([]);

  useEffect(() => {
    fetchEnquiries();
  }, []);

  const fetchEnquiries = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/enquiries", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setEnquiries(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteEnquiry = async (id) => {
    if (!window.confirm("Delete enquiry?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/enquiries/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchEnquiries();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-4xl font-black mb-8">
          Customer Enquiries
        </h1>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {enquiries.map((enquiry) => (
            <div
              key={enquiry._id}
              className="bg-white rounded-3xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold">
                {enquiry.vehicleName}
              </h2>

              <p>{enquiry.name}</p>
              <p>{enquiry.phone}</p>
              <p>{enquiry.brand}</p>
              <p>{enquiry.year}</p>

              <div className="flex gap-3 mt-5">
                <a
                  href={`tel:${enquiry.phone}`}
                  className="flex-1 bg-green-600 text-white text-center py-3 rounded-xl"
                >
                  Call
                </a>

                <button
                  onClick={() =>
                    deleteEnquiry(enquiry._id)
                  }
                  className="flex-1 bg-red-600 text-white py-3 rounded-xl"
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