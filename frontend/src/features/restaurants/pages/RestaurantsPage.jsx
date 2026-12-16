import { useState, useEffect } from "react";
import { getRestaurants } from "../api/restaurantsApi";
import RestaurantCard from "../components/RestaurantCard";
import "../styles/restaurants.css";

function RestaurantsPage() {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function RestaurantsFetch() {
            try {
                const data = await getRestaurants(controller.signal);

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

        RestaurantsFetch();

        return () => controller.abort();
    }, []);

    if (loading) {
        return <p>Loading restaurant...</p>;
    }

    if (error) {
        return <p>{error}</p>;
    }

    if (!restaurant?.length) {
        return <p>No restaurants found.</p>;
    }

    return (
        <main className="restaurants-page">
            <h1>All the restaurants</h1>
            <div className="restaurants-grid">
                {restaurant
                    .filter(item => Number(item.is_published) === 1)
                    .map(item => (
                        <RestaurantCard key={item.id} restaurant={item} />
                    ))}
            </div>
        </main>
    );
}

export default RestaurantsPage;
