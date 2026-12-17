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

    if (response.status === 404 && result.data.length === 0) {
        return result.data;
    }

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function CreateRestaurants(restaurant, signal) {
    const response = await fetch("/api/restaurants.php", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(restaurant),
        signal,
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}


export async function UpdateRestaurants(restaurant, signal) {
    const response = await fetch(`/api/restaurants.php?id=${encodeURIComponent(restaurant.id)}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(restaurant),
        signal,
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }
    return result.new_data;
}


export async function DeleteRestaurants(id, signal) {
    const response = await fetch(`/api/restaurants.php?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        signal,
    });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}