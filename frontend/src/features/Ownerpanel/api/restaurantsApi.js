export async function getOwnedRestaurant(ownerId, signal) {
    const response = await fetch("/api/restaurants.php", { signal: signal });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    for (const restaurant of result.data) {
        if (Number(restaurant.owner_id) === Number(ownerId)) {
            return restaurant;
        }
    }

    return null;
}
