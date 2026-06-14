import { useState } from "react";
import API from "../services/api";

export default function SellBike() {
  const [formData, setFormData] = useState({
    ownerName: "",
    phone: "",
    vehicleName: "",
    brand: "",
    year: "",
    kilometersDriven: "",
    expectedPrice: "",
    description: "",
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

      const imageUrls = [];

      // Upload images to Cloudinary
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

      // Submit bike details
      await API.post("/used-bikes", {
        ...formData,
        images: imageUrls,
      });

      alert(
        "Bike submitted successfully!"
      );

      setFormData({
        ownerName: "",
        phone: "",
        vehicleName: "",
        brand: "",
        year: "",
        kilometersDriven: "",
        expectedPrice: "",
        description: "",
      });

      setImages([]);
      setPreviewImages([]);
    } catch (error) {
      console.log(error);

      alert(
        error.response?.data?.message ||
          "Failed to submit bike"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero Section */}
      <div className="bg-red-700 text-white py-16">
        <div className="max-w-6xl mx-auto px-6">
          <p className="uppercase tracking-[0.3em] text-yellow-300 mb-3">
            Sell Your Bike
          </p>

          <h1
            className="text-5xl font-black"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Get The Best Value
          </h1>

          <p className="mt-4 text-lg">
            Submit your bike details and
            Rahul Motors will contact you.
          </p>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-5xl mx-auto px-6 py-12">

        <div className="bg-white rounded-3xl shadow-lg p-8">

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <div className="grid md:grid-cols-2 gap-5">

              <input
                type="text"
                name="ownerName"
                placeholder="Owner Name"
                value={formData.ownerName}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

              <input
                type="text"
                name="vehicleName"
                placeholder="Vehicle Name"
                value={formData.vehicleName}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

              <input
                type="text"
                name="brand"
                placeholder="Brand"
                value={formData.brand}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

              <input
                type="number"
                name="year"
                placeholder="Year"
                value={formData.year}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

              <input
                type="number"
                name="kilometersDriven"
                placeholder="Kilometers Driven"
                value={formData.kilometersDriven}
                onChange={handleChange}
                required
                className="border rounded-xl p-4"
              />

            </div>

            <input
              type="number"
              name="expectedPrice"
              placeholder="Expected Price"
              value={formData.expectedPrice}
              onChange={handleChange}
              required
              className="w-full border rounded-xl p-4"
            />

            <textarea
              name="description"
              placeholder="Describe your bike..."
              value={formData.description}
              onChange={handleChange}
              rows="5"
              className="w-full border rounded-xl p-4"
            />

            {/* Images */}

            <div>
              <label className="block font-semibold mb-3">
                Upload Bike Photos
              </label>

              <input
                type="file"
                multiple
                accept="image/*"
                onChange={handleImageChange}
                className="w-full border rounded-xl p-4"
              />

              {previewImages.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mt-4">

                  {previewImages.map(
                    (image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt=""
                        className="h-32 w-full object-cover rounded-xl"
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
                ? "Submitting..."
                : "Submit Bike Request"}
            </button>

          </form>

        </div>

      </div>

    </div>
  );
}