import { Route, Routes, useParams } from "react-router";
import MenuPage from "../features/menu/pages/MenuPage";
import RestaurantsPage from "../features/restaurants/pages/RestaurantsPage";

function MenuRoute() {
    const { restaurantId } = useParams();

    return <MenuPage key={restaurantId} restaurantId={restaurantId} />;
}

export default function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<RestaurantsPage />} />
            <Route path="/restaurants/:restaurantId/menu" element={<MenuRoute />} />
            <Route path="*" element={<p>Page not found.</p>} />
        </Routes>
    );
}
