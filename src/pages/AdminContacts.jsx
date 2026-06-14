import { useEffect, useState } from "react";
import API from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function AdminContacts() {
  const [contacts, setContacts] = useState([]);

  useEffect(() => {
    fetchContacts();
  }, []);

  const fetchContacts = async () => {
    try {
      const token = localStorage.getItem("token");

      const res = await API.get("/contact", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setContacts(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteContact = async (id) => {
    if (!window.confirm("Delete message?")) return;

    try {
      const token = localStorage.getItem("token");

      await API.delete(`/contact/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      fetchContacts();
    } catch (error) {
      alert("Delete failed");
    }
  };

  return (
    <AdminLayout>
      <div className="p-8">
        <h1 className="text-4xl font-black mb-8">
          Contact Messages
        </h1>

        <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
          {contacts.map((contact) => (
            <div
              key={contact._id}
              className="bg-white rounded-3xl shadow-md p-6"
            >
              <h2 className="text-2xl font-bold">
                {contact.name}
              </h2>

              <p>{contact.email}</p>
              <p>{contact.phone}</p>

              <div className="bg-gray-100 rounded-xl p-4 mt-4">
                {contact.message}
              </div>

              <div className="flex gap-3 mt-5">
                <a
                  href={`mailto:${contact.email}`}
                  className="flex-1 bg-blue-600 text-white text-center py-3 rounded-xl"
                >
                  Email
                </a>

                <button
                  onClick={() =>
                    deleteContact(contact._id)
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