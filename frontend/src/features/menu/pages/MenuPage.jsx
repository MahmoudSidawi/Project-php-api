import { useState, useEffect } from "react";
import { getRestaurantMenu } from "../api/menuApi";
import RestaurantHeader from "../components/RestaurantHeader";
import "../styles/menu.css";
import CategorySection from "../components/CategorySection"

function MenuPage({ restaurantId }) {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchMenu() {
            try {
                const data = await getRestaurantMenu(restaurantId, controller.signal);

                setRestaurant(data);

            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            }
            finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        fetchMenu();

        return () => controller.abort();
    }, [restaurantId]);

    if (loading) {
        return <p>Loading restaurant...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!restaurant) {
        return <p>Restaurant not found.</p>;
    }

   return (
    <main>
        <RestaurantHeader restaurant={restaurant} />

        {restaurant.categories.map(category => (
            <CategorySection
                key={category.id}
                category={category}
            />
        ))}
    </main>
);
}

export default MenuPage;
