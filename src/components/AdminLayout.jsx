import AdminSidebar from "./AdminSidebar";

export default function AdminLayout({
  children,
}) {
  return (
    <div className="flex bg-gray-100">
      <AdminSidebar />

      <div className="flex-1">
        {children}
      </div>
    </div>
  );
}