export async function getProducts(restaurantId, signal) {
    const response = await fetch(`/api/restaurant-products.php?restaurant_id=${encodeURIComponent(restaurantId)}`, { signal: signal });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function searchProducts(restaurantId, name, signal) {
    const products = await getProducts(restaurantId, signal);

    return products.filter(product => product.name.toLowerCase().includes(name.toLowerCase()));
}

export async function createProduct(product, signal) {
    const response = await fetch("/api/products.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function updateProduct(product, signal) {
    const response = await fetch(`/api/products.php?id=${encodeURIComponent(product.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(product),
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.new_data;
}

export async function deleteProduct(id, signal) {
    const response = await fetch(`/api/products.php?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}
