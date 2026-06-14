import { Link } from "react-router-dom";

export default function AdminNavbar() {
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("admin");

    window.location.href = "/admin/login";
  };

  return (
    <nav
      style={{
        padding: "15px",
        background: "#111",
        display: "flex",
        gap: "20px",
      }}
    >
      <Link to="/admin/dashboard" style={{ color: "white" }}>
        Dashboard
      </Link>

      <Link to="/admin/vehicles" style={{ color: "white" }}>
        Vehicles
      </Link>

      <Link to="/admin/add-vehicle" style={{ color: "white" }}>
        Add Vehicle
      </Link>

      <Link to="/admin/used-bikes" style={{ color: "white" }}>
        Used Bikes
      </Link>

      <Link to="/admin/enquiries" style={{ color: "white" }}>
        Enquiries
      </Link>

      <Link to="/admin/contacts" style={{ color: "white" }}>
        Contacts
      </Link>

      <button
        onClick={logout}
        style={{
          cursor: "pointer",
        }}
      >
        Logout
      </button>
    </nav>
  );
}