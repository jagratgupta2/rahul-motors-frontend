import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

export default function AdminLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      setLoading(true);

      const res = await API.post(
        "/admin/login",
        formData
      );

      localStorage.setItem(
        "token",
        res.data.token
      );

      localStorage.setItem(
        "admin",
        JSON.stringify(res.data.admin)
      );

      navigate("/admin/dashboard");
    } catch (error) {
      alert(
        error.response?.data?.message ||
          "Login Failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex">

      {/* Left Side */}
      <div className="hidden lg:flex w-1/2 bg-gradient-to-br from-red-900 via-red-700 to-red-600 items-center justify-center p-12">

        <div>

          <p className="text-yellow-300 uppercase tracking-[0.5em] mb-4">
            Tulsi's
          </p>

          <h1
            className="text-white text-7xl font-black leading-none"
            style={{
              fontFamily: "Playfair Display",
            }}
          >
            Rahul
            <br />
            Motors
          </h1>

          <p className="mt-8 text-white text-xl">
            Admin Control Panel
          </p>

          <p className="mt-3 text-white/80 max-w-md">
            Manage vehicles, customer enquiries,
            contact messages, and used bike requests
            from one place.
          </p>

        </div>

      </div>

      {/* Right Side */}
      <div className="flex-1 flex items-center justify-center bg-gray-100 p-8">

        <div className="w-full max-w-md bg-white p-10 rounded-3xl shadow-xl">

          <div className="text-center mb-8">

            <p className="text-red-700 uppercase tracking-[0.3em] text-sm">
              Admin Login
            </p>

            <h2
              className="text-4xl font-black mt-2"
              style={{
                fontFamily: "Playfair Display",
              }}
            >
              Welcome Back
            </h2>

          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-5"
          >

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-4 focus:outline-none focus:border-red-700"
            />

            <input
              type="password"
              name="password"
              placeholder="Password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border border-gray-300 rounded-xl px-4 py-4 focus:outline-none focus:border-red-700"
            />

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-red-700 hover:bg-red-800 text-white py-4 rounded-xl font-semibold transition"
            >
              {loading
                ? "Signing In..."
                : "Login"}
            </button>

          </form>

          <div className="mt-8 text-center text-gray-500 text-sm">
            Rahul Motors Admin Portal
          </div>

        </div>

      </div>

    </div>
  );
}