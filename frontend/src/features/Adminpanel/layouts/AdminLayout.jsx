import { Outlet } from "react-router";
import AdminSidebar from "../components/AdminSidebar";
import "../styles/admin.css";

function AdminLayout() {
    return (
        <div className="admin-layout">
            <AdminSidebar />
            <main className="admin-layout__content">
                <Outlet />
            </main>
        </div>
    );
}
export default AdminLayout;