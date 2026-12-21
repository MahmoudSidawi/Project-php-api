import { Route, Routes, useParams } from "react-router";
import AdminLayout from "../features/Adminpanel/layouts/AdminLayout";
import DashboardPage from "../features/Adminpanel/pages/DashboardPage";
import AdminRestaurantsPage from "../features/Adminpanel/pages/RestaurantsPage";
import UsersPage from "../features/Adminpanel/pages/UsersPage";
import LoginPage from "../features/auth/pages/LoginPage";
import CartPage from "../features/menu/pages/CartPage";
import MenuPage from "../features/menu/pages/MenuPage";
import RestaurantsPage from "../features/restaurants/pages/RestaurantsPage";

function MenuRoute() {
    const { restaurantId } = useParams();

    return <MenuPage key={restaurantId} restaurantId={restaurantId} />;
}

function CartRoute() {
    const { restaurantId } = useParams();

    return <CartPage key={restaurantId} restaurantId={restaurantId} />;
}

export default function AppRoutes({ onLogin }) {
    return (
        <Routes>
            <Route path="/" element={<RestaurantsPage />} />
            <Route path="/login" element={<LoginPage onLogin={onLogin} />} />
            <Route path="/restaurants/:restaurantId/menu" element={<MenuRoute />} />
            <Route path="/restaurants/:restaurantId/cart" element={<CartRoute />} />
            <Route path="/admin" element={<AdminLayout />}>
                <Route index element={<DashboardPage />} />
                <Route path="restaurants" element={<AdminRestaurantsPage />} />
                <Route path="users" element={<UsersPage />} />
            </Route>
            <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
    );
}
