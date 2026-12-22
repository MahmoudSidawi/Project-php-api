export async function getOwnedRestaurant(ownerId, signal) {
    let totalPages = 1;

    for (let page = 1; page <= totalPages; page++) {
        const response = await fetch(`/api/restaurants.php?page=${page}`, { signal: signal });

        const result = await response.json();

        if (!response.ok || !result.status) {
            throw new Error(result.message);
        }

        for (const restaurant of result.data) {
            if (Number(restaurant.owner_id) === Number(ownerId)) {
                return restaurant;
            }
        }

        totalPages = Math.ceil(result.pagination.total / result.pagination.limit);
    }

    return null;
}
