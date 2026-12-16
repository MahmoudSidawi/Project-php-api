export async function getRestaurants(signal) {
    const response = await fetch(`/api/restaurants.php`, {signal});

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}
