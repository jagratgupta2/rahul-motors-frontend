import { useState } from "react";
import API from "../services/api";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await API.post("/contact", formData);

      alert("Message sent successfully!");

      setFormData({
        name: "",
        email: "",
        phone: "",
        message: "",
      });
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Failed to send message"
      );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">

      {/* Header */}
      <section className="bg-red-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-8">
          <p className="uppercase tracking-[0.4em] text-yellow-300 mb-3">
            Contact
          </p>

          <h1
            className="text-6xl font-black"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Get In Touch
          </h1>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-8 py-20">
        <div className="grid lg:grid-cols-2 gap-12">

          {/* Left Side */}
          <div>
            <h2
              className="text-4xl font-black mb-8"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              Tulsi's Rahul Motors
            </h2>

            <div className="space-y-6 text-lg">

              <div>
                <h3 className="font-bold mb-2">
                  📍 Address
                </h3>

                <p className="text-gray-600">
                  5, Jana Krishna House,
                  <br />
                  3-5-143, Opposite Traffic Police Station,
                  <br />
                  King Koti,
                  <br />
                  Hyderabad, Telangana 500029
                </p>
              </div>

              <div>
                <h3 className="font-bold mb-2">
                  📞 Phone
                </h3>

                <p className="text-gray-600">
                  +91 XXXXXXXXXX
                </p>
              </div>

              <div>
                <h3 className="font-bold mb-2">
                  💬 WhatsApp
                </h3>

                <a
                  href="https://wa.me/91XXXXXXXXXX"
                  target="_blank"
                  rel="noreferrer"
                  className="text-green-600 font-semibold"
                >
                  Chat on WhatsApp
                </a>
              </div>

              <div>
                <h3 className="font-bold mb-2">
                  ✉ Email
                </h3>

                <p className="text-gray-600">
                  info@rahulmotors.com
                </p>
              </div>

            </div>
          </div>

          {/* Contact Form */}
          <div className="bg-white p-8 rounded-3xl shadow-lg">

            <h3 className="text-2xl font-bold mb-6">
              Send Us A Message
            </h3>

            <form
              onSubmit={handleSubmit}
              className="space-y-4"
            >

              <input
                type="text"
                name="name"
                placeholder="Your Name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />

              <input
                type="email"
                name="email"
                placeholder="Your Email"
                value={formData.email}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />

              <input
                type="text"
                name="phone"
                placeholder="Phone Number"
                value={formData.phone}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />

              <textarea
                name="message"
                placeholder="Your Message"
                rows="5"
                value={formData.message}
                onChange={handleChange}
                required
                className="w-full border border-gray-300 rounded-xl px-4 py-3"
              />

              <button
                type="submit"
                className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded-xl font-semibold transition"
              >
                Send Message
              </button>

            </form>

          </div>

        </div>
      </section>

      {/* Google Maps */}
      <section className="pb-20 px-8">
        <div className="max-w-7xl mx-auto rounded-3xl overflow-hidden shadow-lg">
          <iframe
            title="Rahul Motors Location"
            src="https://www.google.com/maps?q=5,Jana Krishna House,3-5-143,King Koti,Hyderabad&output=embed"
            width="100%"
            height="450"
            style={{ border: 0 }}
            allowFullScreen=""
            loading="lazy"
          ></iframe>
        </div>
      </section>

    </div>
  );
}