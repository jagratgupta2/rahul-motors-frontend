import { Routes, Route, useLocation } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import WhatsAppButton from "./components/WhatsAppButton";

import Home from "./pages/Home";
import Vehicles from "./pages/Vehicles";
import VehicleDetails from "./pages/VehicleDetails";
import SellBike from "./pages/SellBike";
import Contact from "./pages/Contact";

import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AdminVehicles from "./pages/AdminVehicles";
import AddVehicle from "./pages/AddVehicle";
import EditVehicle from "./pages/EditVehicle";
import AdminUsedBikes from "./pages/AdminUsedBikes";
import AdminEnquiries from "./pages/AdminEnquiries";
import AdminContacts from "./pages/AdminContacts";

function App() {
  const location = useLocation();

  const isAdminRoute =
    location.pathname.startsWith("/admin");

  return (
    <>
      {/* Customer Navbar */}
      {!isAdminRoute && <Navbar />}

      <Routes>
        {/* Customer Routes */}
        <Route path="/" element={<Home />} />

        <Route
          path="/vehicles"
          element={<Vehicles />}
        />

        <Route
          path="/vehicles/:id"
          element={<VehicleDetails />}
        />

        <Route
          path="/sell-bike"
          element={<SellBike />}
        />

        <Route
          path="/contact"
          element={<Contact />}
        />

        {/* Admin Routes */}
        <Route
          path="/admin/login"
          element={<AdminLogin />}
        />

        <Route
          path="/admin/dashboard"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/vehicles"
          element={<AdminVehicles />}
        />

        <Route
          path="/admin/add-vehicle"
          element={<AddVehicle />}
        />

        <Route
          path="/admin/edit-vehicle/:id"
          element={<EditVehicle />}
        />

        <Route
          path="/admin/used-bikes"
          element={<AdminUsedBikes />}
        />

        <Route
          path="/admin/enquiries"
          element={<AdminEnquiries />}
        />

        <Route
          path="/admin/contacts"
          element={<AdminContacts />}
        />
      </Routes>

      {/* Customer Footer */}
      {!isAdminRoute && <Footer />}

      {/* WhatsApp Button */}
      {!isAdminRoute && <WhatsAppButton />}
    </>
  );
}

export default App;