import { Navigate, Outlet } from "react-router-dom";
import AdminLayout from "../layouts/AdminLayout";

export default function AdminGuard() {
  if (!localStorage.getItem("adminToken")) {
    return <Navigate to="/admin/login" replace />;
  }

  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

// CUSTOMER PROTECTED ROUTE
