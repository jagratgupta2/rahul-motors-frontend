import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../services/api";

export default function VehicleDetails() {
  const { id } = useParams();

  const [vehicle, setVehicle] = useState(null);
  const [selectedImage, setSelectedImage] = useState("");

  const [enquiryData, setEnquiryData] = useState({
    name: "",
    phone: "",
  });

  useEffect(() => {
    fetchVehicle();
  }, []);

  const fetchVehicle = async () => {
    try {
      const res = await API.get(`/vehicles/${id}`);

      setVehicle(res.data);

      if (res.data.images?.length > 0) {
        setSelectedImage(res.data.images[0]);
      }
    } catch (error) {
      console.log(error);
    }
  };

  const handleChange = (e) => {
    setEnquiryData({
      ...enquiryData,
      [e.target.name]: e.target.value,
    });
  };

  const handleEnquiry = async (e) => {
    e.preventDefault();

    try {
      await API.post("/enquiries", {
        name: enquiryData.name,
        phone: enquiryData.phone,
        vehicleName: vehicle.name,
        brand: vehicle.brand,
        year: vehicle.year,
      });

      alert("Enquiry submitted successfully!");

      setEnquiryData({
        name: "",
        phone: "",
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to submit enquiry"
      );
    }
  };

  if (!vehicle) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Loading...
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Hero */}
      <section className="bg-red-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          <p className="uppercase tracking-[0.4em] text-yellow-300 mb-3">
            Vehicle Details
          </p>

          <h1
            className="text-5xl md:text-6xl font-black"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            {vehicle.name}
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid lg:grid-cols-2 gap-12">

          {/* Images */}
          <div>

            <div className="bg-white rounded-3xl overflow-hidden shadow-lg">
              {selectedImage ? (
                <img
                  src={selectedImage}
                  alt={vehicle.name}
                  className="w-full h-[500px] object-cover"
                />
              ) : (
                <div className="h-[500px] flex items-center justify-center">
                  No Image Available
                </div>
              )}
            </div>

            <div className="flex gap-3 mt-4 flex-wrap">
              {vehicle.images?.map((img, index) => (
                <img
                  key={index}
                  src={img}
                  alt=""
                  onClick={() =>
                    setSelectedImage(img)
                  }
                  className={`w-24 h-20 object-cover rounded-xl cursor-pointer border-2 ${
                    selectedImage === img
                      ? "border-red-700"
                      : "border-transparent"
                  }`}
                />
              ))}
            </div>

          </div>

          {/* Info */}
          <div>

            <p className="text-red-700 font-semibold mb-2">
              {vehicle.brand}
            </p>

            <h2
              className="text-5xl font-black mb-6"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              {vehicle.name}
            </h2>

            <div className="space-y-4 text-lg">

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">
                  Category
                </span>

                <span>
                  {vehicle.category}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">
                  Year
                </span>

                <span>
                  {vehicle.year}
                </span>
              </div>

              <div className="flex justify-between border-b pb-3">
                <span className="font-semibold">
                  Brand
                </span>

                <span>
                  {vehicle.brand}
                </span>
              </div>

            </div>

            <div className="mt-8">
                <div className="mt-8 flex flex-wrap gap-4">
  <a
    href={`https://wa.me/91YOURNUMBER?text=Hello Rahul Motors, I am interested in the ${vehicle.name} (${vehicle.brand}) listed on your website.`}
    target="_blank"
    rel="noreferrer"
    className="bg-green-600 hover:bg-green-700 text-white px-8 py-4 rounded-xl font-semibold transition"
  >
    WhatsApp Now
  </a>
</div>
              <p className="text-gray-500">
                Price
              </p>

              <p className="text-5xl font-black text-red-700">
                ₹{vehicle.price?.toLocaleString()}
              </p>
            </div>

            {/* Enquiry Form */}
            <div className="mt-10 bg-white p-8 rounded-3xl shadow-lg">

              <h3 className="text-2xl font-bold mb-6">
                Enquire About This Vehicle
              </h3>

              <form
                onSubmit={handleEnquiry}
                className="space-y-4"
              >

                <input
                  type="text"
                  name="name"
                  placeholder="Your Name"
                  value={enquiryData.name}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-700"
                />

                <input
                  type="number"
                  name="phone"
                  placeholder="Phone Number"
                  value={enquiryData.phone}
                  onChange={handleChange}
                  required
                  className="w-full border border-gray-300 rounded-xl px-4 py-3 outline-none focus:border-red-700"
                />

                <button
                  type="submit"
                  className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded-xl font-semibold transition"
                >
                  Submit Enquiry
                </button>

              </form>

            </div>

          </div>

        </div>

      </section>

    </div>
  );
}