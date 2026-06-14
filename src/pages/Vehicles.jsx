import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";

export default function Vehicles() {
  const [vehicles, setVehicles] = useState([]);

  const [search, setSearch] = useState("");
  const [brand, setBrand] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetchVehicles();
  }, [search, brand, category]);

  const fetchVehicles = async () => {
    try {
      const res = await API.get(
        `/vehicles?search=${search}&brand=${brand}&category=${category}`
      );

      setVehicles(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="bg-gray-100 min-h-screen">

      {/* Hero */}
      <section className="bg-red-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-6">

          <p className="uppercase tracking-[0.4em] text-yellow-300 mb-3">
            Rahul Motors
          </p>

          <h1
            className="text-5xl md:text-6xl font-black"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Find Your Ride
          </h1>

          <p className="mt-4 text-lg text-white/90">
            Explore our collection of premium
            pre-owned bikes and scooters.
          </p>

        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-6 py-8">

        <div className="bg-white p-6 rounded-3xl shadow-md">

          <div className="grid md:grid-cols-3 gap-4">

            <input
              type="text"
              placeholder="Search Vehicle"
              value={search}
              onChange={(e) =>
                setSearch(e.target.value)
              }
              className="border rounded-xl p-4"
            />

            <input
              type="text"
              placeholder="Brand"
              value={brand}
              onChange={(e) =>
                setBrand(e.target.value)
              }
              className="border rounded-xl p-4"
            />

            <select
              value={category}
              onChange={(e) =>
                setCategory(e.target.value)
              }
              className="border rounded-xl p-4"
            >
              <option value="">
                All Categories
              </option>

              <option value="Bike">
                Bike
              </option>

              <option value="Scooter">
                Scooter
              </option>
            </select>

          </div>

        </div>

      </section>

      {/* Results Count */}
      <section className="max-w-7xl mx-auto px-6">

        <p className="text-gray-600 mb-6">
          {vehicles.length} Vehicles Available
        </p>

      </section>

      {/* Vehicle Cards */}
      <section className="max-w-7xl mx-auto px-6 pb-16">

        {vehicles.length === 0 ? (
          <div className="bg-white rounded-3xl p-10 text-center shadow-md">
            <h2 className="text-2xl font-bold">
              No Vehicles Found
            </h2>

            <p className="text-gray-500 mt-2">
              Try changing your filters.
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">

            {vehicles.map((vehicle) => (
              <Link
                key={vehicle._id}
                to={`/vehicles/${vehicle._id}`}
                className="bg-white rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition group"
              >

                {vehicle.images?.length > 0 ? (
                  <img
                    src={vehicle.images[0]}
                    alt={vehicle.name}
                    className="w-full h-56 object-cover group-hover:scale-105 transition duration-300"
                  />
                ) : (
                  <div className="w-full h-56 bg-gray-200 flex items-center justify-center">
                    No Image
                  </div>
                )}

                <div className="p-5">

                  <p className="text-red-700 font-semibold">
                    {vehicle.brand}
                  </p>

                  <h3 className="text-xl font-bold mt-2">
                    {vehicle.name}
                  </h3>

                  <p className="text-gray-500 mt-2">
                    {vehicle.category}
                  </p>

                  <p className="text-2xl font-black text-red-700 mt-4">
                    ₹
                    {vehicle.price?.toLocaleString()}
                  </p>

                </div>

              </Link>
            ))}

          </div>
        )}

      </section>

    </div>
  );
}