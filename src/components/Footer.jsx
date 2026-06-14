import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="bg-gray-950 text-white border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 md:px-8 py-10 md:py-16">

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">

          {/* Brand */}
          <div>
            <p className="text-yellow-400 uppercase tracking-[0.3em] text-xs mb-2">
              Tulsi's
            </p>

            <h2
              className="text-3xl md:text-4xl font-black mb-4"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              Rahul Motors
            </h2>

            <p className="text-gray-400 text-sm md:text-base leading-relaxed">
              Auto Consultants
              <br />
              Sales • Purchase • Exchange
              <br />
              Premium Pre-Owned Bikes & Scooters
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">
              Quick Links
            </h3>

            <div className="flex flex-col gap-3 text-sm md:text-base">

              <Link
                to="/"
                className="text-gray-300 hover:text-yellow-400 transition"
              >
                Home
              </Link>

              <Link
                to="/vehicles"
                className="text-gray-300 hover:text-yellow-400 transition"
              >
                Find Your Ride
              </Link>

              <Link
                to="/sell-bike"
                className="text-gray-300 hover:text-yellow-400 transition"
              >
                Sell Your Bike
              </Link>

              <Link
                to="/contact"
                className="text-gray-300 hover:text-yellow-400 transition"
              >
                Contact
              </Link>

            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg md:text-xl font-bold mb-4">
              Contact Us
            </h3>

            <div className="space-y-3 text-gray-300 text-sm md:text-base">

              <p className="leading-relaxed">
                📍 5, Jana Krishna House
                <br />
                3-5-143, Opposite Traffic Police Station
                <br />
                King Koti, Hyderabad
                <br />
                Telangana 500029
              </p>

              <p>
                📞 +91 XXXXXXXXXX
              </p>

              <p>
                💬 WhatsApp Available
              </p>

              <p>
                ✉️ info@rahulmotors.com
              </p>

            </div>
          </div>

        </div>

        {/* Bottom Line */}
        <div className="border-t border-gray-800 mt-10 pt-6 text-center text-gray-500 text-xs md:text-sm">
          © {new Date().getFullYear()} Tulsi's Rahul Motors. All Rights Reserved.
        </div>

      </div>
    </footer>
  );
}