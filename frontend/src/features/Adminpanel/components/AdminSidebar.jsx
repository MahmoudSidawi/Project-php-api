import { NavLink } from "react-router";

export default function AdminSidebar() {
    return (
        <aside className="admin-sidebar">
            <nav className="admin-sidebar__nav" aria-label="Admin navigation">
                <NavLink to="." end className="admin-sidebar__link">
                    Dashboard
                </NavLink>
                <NavLink to="restaurants" className="admin-sidebar__link">
                    Restaurants
                </NavLink>
                <NavLink to="users" className="admin-sidebar__link">
                    Users
                </NavLink>
            </nav>
        </aside>
    );
}
