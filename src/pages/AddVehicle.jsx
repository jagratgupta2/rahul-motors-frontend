import { useState } from "react";
import API from "../services/api";
import AdminLayout from "../components/AdminLayout";

export default function AddVehicle() {
  const [formData, setFormData] = useState({
    name: "",
    brand: "",
    category: "",
    price: "",
    year: "",
  });

  const [images, setImages] = useState([]);
  const [previewImages, setPreviewImages] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    const files = Array.from(e.target.files);

    setImages(files);

    const previews = files.map((file) =>
      URL.createObjectURL(file)
    );

    setPreviewImages(previews);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const token = localStorage.getItem("token");

      const imageUrls = [];

      for (const image of images) {
        const imageData = new FormData();

        imageData.append("image", image);

        const uploadRes = await API.post(
          "/upload",
          imageData,
          {
            headers: {
              "Content-Type":
                "multipart/form-data",
            },
          }
        );

        imageUrls.push(
          uploadRes.data.imageUrl
        );
      }

      await API.post(
        "/vehicles",
        {
          ...formData,
          price: Number(formData.price),
          year: Number(formData.year),
          images: imageUrls,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert("Vehicle added successfully!");

      setFormData({
        name: "",
        brand: "",
        category: "",
        price: "",
        year: "",
      });

      setImages([]);
      setPreviewImages([]);
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to add vehicle"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <AdminLayout>
      <div className="min-h-screen bg-gray-100">

        {/* Header */}
        <div className="bg-red-700 text-white py-10 px-8">
          <h1
            className="text-5xl font-black"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Add Vehicle
          </h1>
        </div>

        {/* Form */}
        <div className="p-8">

          <div className="max-w-4xl bg-white p-8 rounded-3xl shadow-md">

            <form
              onSubmit={handleSubmit}
              className="space-y-5"
            >

              <input
                type="text"
                name="name"
                placeholder="Vehicle Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-4"
              />

              <input
                type="text"
                name="brand"
                placeholder="Brand"
                value={formData.brand}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-4"
              />

              <select
                name="category"
                value={formData.category}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-4"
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

              <input
                type="number"
                name="price"
                placeholder="Price"
                value={formData.price}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-4"
              />

              <input
                type="number"
                name="year"
                placeholder="Year"
                value={formData.year}
                onChange={handleChange}
                required
                className="w-full border rounded-xl p-4"
              />

              {/* Images */}

              <div>
                <label className="block font-semibold mb-3">
                  Vehicle Images
                </label>

                <input
                  type="file"
                  multiple
                  accept="image/*"
                  onChange={handleImageChange}
                  className="w-full border rounded-xl p-4"
                />

                {previewImages.length > 0 && (
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-5">

                    {previewImages.map(
                      (image, index) => (
                        <img
                          key={index}
                          src={image}
                          alt=""
                          className="h-32 w-full object-cover rounded-xl border"
                        />
                      )
                    )}

                  </div>
                )}
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded-xl font-semibold transition"
              >
                {loading
                  ? "Uploading Vehicle..."
                  : "Add Vehicle"}
              </button>

            </form>

          </div>

        </div>

      </div>
    </AdminLayout>
  );
}