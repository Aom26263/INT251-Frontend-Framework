import { NavLink, Outlet } from "react-router";
import AppLayout from "../components/layouts/AppLayout";

export function AdminPage() {
  return (
    <AppLayout>
      <main className="content admin-content">
        <nav className="admin-tabs">
          <NavLink className="admin-tab" to="/admin/foods">
            🍛 รายการอาหาร
          </NavLink>
          <NavLink className="admin-tab" to="/admin/categories">
            🗂️ ประเภทอาหาร
          </NavLink>
        </nav>
        <Outlet />
      </main>
    </AppLayout>
  );
}
