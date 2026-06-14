import { useEffect, useState } from "react";
import API from "../services/api";

export default function Home() {
  const [vehicles, setVehicles] = useState([]);

  useEffect(() => {
    fetchVehicles();
  }, []);

  const fetchVehicles = async () => {
    try {
      const res = await API.get("/vehicles");

      setVehicles(res.data.slice(0, 3));
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <>
      {/* HERO SECTION */}
      <section className="relative h-screen overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center animate-bikeZoom"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1558981806-ec527fa84c39?q=80&w=2000')",
          }}
        ></div>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/60"></div>

        {/* Content */}
        <div className="relative z-10 h-full flex items-center">
          <div className="max-w-7xl mx-auto px-8">
            <p className="text-yellow-300 uppercase tracking-[0.5em] mb-6">
              Tulsi's
            </p>

            <h1
              className="text-white leading-none"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              <span className="block text-7xl md:text-9xl font-black">
                Rahul
              </span>

              <span className="block text-7xl md:text-9xl font-black">
                Motors
              </span>
            </h1>

            <p className="mt-6 text-yellow-300 tracking-[0.3em] uppercase">
              Auto Consultants
            </p>

            <p className="mt-8 text-white text-xl md:text-2xl max-w-2xl">
              Sales • Purchase • Exchange
              <br />
              Premium Pre-Owned Bikes & Scooters
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="/vehicles"
                className="bg-red-700 hover:bg-red-800 px-8 py-4 rounded-lg text-white font-semibold transition"
              >
                Explore Inventory
              </a>

              <a
                href="/sell-bike"
                className="border border-white px-8 py-4 rounded-lg text-white hover:bg-white hover:text-black transition"
              >
                Sell Your Bike
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* FEATURED INVENTORY */}
      <section className="py-24 bg-gray-50">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-red-700 uppercase tracking-[0.4em] mb-4">
            Featured Inventory
          </p>

          <h2
            className="text-5xl font-black mb-12"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Available Vehicles
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {vehicles.map((vehicle) => (
              <div
                key={vehicle._id}
                className="bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl hover:-translate-y-2 transition duration-300"
              >
                <img
                  src={
                    vehicle.images?.[0] ||
                    "https://via.placeholder.com/400"
                  }
                  alt={vehicle.name}
                  className="w-full h-64 object-cover"
                />

                <div className="p-6">
                  <h3 className="text-2xl font-bold mb-2">
                    {vehicle.name}
                  </h3>

                  <p className="text-gray-600 mb-2">
                    {vehicle.brand}
                  </p>

                  <p className="text-red-700 font-bold text-xl">
                    ₹{vehicle.price}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY RAHUL MOTORS */}
      <section className="py-24 bg-white">
        <div className="max-w-7xl mx-auto px-8">
          <p className="text-red-700 uppercase tracking-[0.4em] mb-4">
            Why Rahul Motors
          </p>

          <h2
            className="text-5xl font-black mb-12 text-gray-900"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Trusted Pre-Owned Vehicle Partner
          </h2>

          <div className="grid md:grid-cols-3 gap-10">
            <div className="p-8 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4">
                Quality Assured
              </h3>

              <p className="text-gray-600">
                Every vehicle is carefully inspected before being listed,
                ensuring reliability and peace of mind.
              </p>
            </div>

            <div className="p-8 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4">
                Transparent Deals
              </h3>

              <p className="text-gray-600">
                Honest pricing, complete vehicle details,
                and no hidden surprises.
              </p>
            </div>

            <div className="p-8 border border-gray-200 rounded-2xl shadow-sm hover:shadow-lg transition">
              <h3 className="text-2xl font-bold mb-4">
                Buy • Sell • Exchange
              </h3>

              <p className="text-gray-600">
                Everything you need for your next two-wheeler journey
                under one roof.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="bg-red-700 py-24">
        <div className="max-w-5xl mx-auto text-center px-8">
          <p className="text-yellow-300 uppercase tracking-[0.4em] mb-4">
            Ready To Upgrade?
          </p>

          <h2
            className="text-white text-5xl font-black mb-8"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Find Your Next Ride Today
          </h2>

          <p className="text-white/90 text-lg mb-10">
            Browse our latest collection of premium pre-owned bikes
            and scooters.
          </p>

          <a
            href="/vehicles"
            className="bg-white text-red-700 px-10 py-4 rounded-lg font-bold hover:bg-yellow-300 transition"
          >
            View Inventory
          </a>
        </div>
      </section>
    </>
  );
}