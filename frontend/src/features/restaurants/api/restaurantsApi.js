export async function getRestaurants(signal) {
    const response = await fetch(`/api/restaurants.php`, { signal: signal });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function searchRestaurants(name, signal) {
    const response = await fetch(`/api/restaurants.php?name=${encodeURIComponent(name)}`, { signal: signal });

    const result = await response.json();

    if (response.status === 404 && Array.isArray(result.data) && result.data.length === 0) {
        return result.data;
    }

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}
