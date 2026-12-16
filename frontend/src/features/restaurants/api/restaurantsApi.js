export async function getRestaurantMenu(id, signal) {
    const response = await fetch(`/api/restaurant.php`, {signal});

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}