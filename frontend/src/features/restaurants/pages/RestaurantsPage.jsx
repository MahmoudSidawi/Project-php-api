import { useState, useEffect } from "react";
import { getRestaurants, searchRestaurants } from "../api/restaurantsApi";
import RestaurantCard from "../components/RestaurantCard";
import "../styles/restaurants.css";

function RestaurantsPage() {
    const [restaurant, setRestaurant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchName, setSearchName] = useState("");

    useEffect(() => {
        const controller = new AbortController();
        const name = searchName.trim();

        async function fetchRestaurants() {
            setLoading(true);
            setError(null);

            try {
                let data;
                if (name === "") {
                    data = await getRestaurants(controller.signal);
                } else {
                    data = await searchRestaurants(name, controller.signal);
                }

                if (!controller.signal.aborted) {
                    setRestaurant(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        let timeoutId;
        if (name === "") {
            fetchRestaurants();
        } else {
            timeoutId = setTimeout(fetchRestaurants, 300);
        }

        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [searchName]);

    const publishedRestaurants = (restaurant ?? []).filter(item => Number(item.is_published) === 1);
    let results;

    if (loading) {
        results = <p>Loading restaurants...</p>;
    } else if (error) {
        results = <p>{error}</p>;
    } else if (publishedRestaurants.length === 0) {
        results = <p>No restaurants found.</p>;
    } else {
        results = (
            <div className="restaurants-grid">
                {publishedRestaurants.map(item => (
                    <RestaurantCard key={item.id} restaurant={item} />
                ))}
            </div>
        );
    }

    return (
        <main className="restaurants-page">
            <h1>The restaurants</h1>
            <input
                className="restaurant-search"
                type="text"
                value={searchName}
                placeholder="Search by name"
                aria-label="Search restaurants by name"
                onChange={(event) => setSearchName(event.target.value)}
            />
            {results}
        </main>
    );
}

export default RestaurantsPage;
