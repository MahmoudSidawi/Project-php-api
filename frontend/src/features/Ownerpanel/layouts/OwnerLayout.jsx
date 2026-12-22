import { useEffect, useState } from "react";
import { Outlet } from "react-router";
import { getOwnedRestaurant } from "../api/restaurantsApi";
import OwnerSidebar from "../components/OwnerSidebar";
import "../../Adminpanel/styles/admin.css";
import "../styles/owner.css";

function OwnerLayout({ ownerId }) {
    const [restaurant, setRestaurant] = useState(undefined);
    const [error, setError] = useState("");

    useEffect(() => {
        const controller = new AbortController();

        async function fetchRestaurant() {
            try {
                const data = await getOwnedRestaurant(ownerId, controller.signal);
                if (!controller.signal.aborted) {
                    setRestaurant(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            }
        }

        fetchRestaurant();
        return () => controller.abort();
    }, [ownerId]);

    return (
        <div className="admin-layout">
            <OwnerSidebar />
            <main className="admin-layout__content">
                {error && <p role="alert">{error}</p>}
                {restaurant === null && <p>No restaurant has been assigned to your account.</p>}
                {restaurant && <Outlet key={restaurant.id} context={{ restaurant, setRestaurant }} />}
            </main>
        </div>
    );
}

export default OwnerLayout;
