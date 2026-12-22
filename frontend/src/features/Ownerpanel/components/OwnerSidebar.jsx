import { NavLink } from "react-router";

export default function OwnerSidebar() {
    return (
        <aside className="admin-sidebar">
            <nav className="admin-sidebar__nav" aria-label="Owner navigation">
                <NavLink to="." end className="admin-sidebar__link">
                    My Restaurant
                </NavLink>
                <NavLink to="categories" className="admin-sidebar__link">
                    Categories
                </NavLink>
                <NavLink to="products" className="admin-sidebar__link">
                    Products
                </NavLink>
            </nav>
        </aside>
    );
}
