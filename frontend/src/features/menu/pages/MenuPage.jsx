import { useState, useEffect } from "react";
import { Link } from "react-router";
import { getRestaurantMenu } from "../api/menuApi";
import CategorySection from "../components/CategorySection";
import RestaurantHeader from "../components/RestaurantHeader";
import useCart from "../useCart";
import "../styles/menu.css";

function MenuPage({ restaurantId }) {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const { items, itemCount, addProduct, saveFailed } = useCart(restaurantId);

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
        <main className="menu-page">
            <nav className="menu-navigation" aria-label="Restaurant navigation">
                <Link to="/">← Back to restaurants</Link>
            </nav>
            <RestaurantHeader
                restaurant={restaurant}
                cartPath={`/restaurants/${restaurantId}/cart`}
                itemCount={itemCount}
            />
            {saveFailed && <p role="alert">Your browser couldn't save this cart.</p>}

            {restaurant.categories.map(category => (
                <CategorySection
                    key={category.id}
                    category={category}
                    cartItems={items}
                    onAddProduct={addProduct}
                />
            ))}
        </main>
    );
}

export default MenuPage;
