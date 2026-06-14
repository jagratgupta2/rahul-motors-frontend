import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import AdminNavbar from "../components/AdminNavbar";

export default function EditVehicle() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    year: "",
  });

  useEffect(() => {
    fetchVehicle();
  }, []);

  const fetchVehicle = async () => {
    try {
      const res = await API.get(`/vehicles/${id}`);

      setFormData({
        name: res.data.name,
        brand: res.data.brand,
        category: res.data.category,
        price: res.data.price,
        year: res.data.year,
      });
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      await API.put(
        `/vehicles/${id}`,
        {
          ...formData,
          price: Number(formData.price),
          year: Number(formData.year),
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vehicle updated successfully");

      navigate("/admin/vehicles");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Update failed"
      );
    }
  };

  return (
    <>
      <AdminNavbar />

      <div style={{ padding: "20px" }}>
        <h1>Edit Vehicle</h1>

        <form onSubmit={handleSubmit}>
          <input
            type="text"
            name="name"
            placeholder="Vehicle Name"
            value={formData.name}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <input
            type="text"
            name="brand"
            placeholder="Brand"
            value={formData.brand}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Category
            </option>

            <option value="Bike">
              Bike
            </option>

            <option value="Scooter">
              Scooter
            </option>
          </select>

          <br />
          <br />

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <input
            type="number"
            name="year"
            placeholder="Year"
            value={formData.year}
            onChange={handleChange}
            required
          />

          <br />
          <br />

          <button type="submit">
            Update Vehicle
          </button>
        </form>
      </div>
    </>
  );
}