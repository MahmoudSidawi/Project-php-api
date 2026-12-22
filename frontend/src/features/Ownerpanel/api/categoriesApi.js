export async function getCategories(restaurantId, signal) {
    const response = await fetch(`/api/menu.php?id=${encodeURIComponent(restaurantId)}`, { signal: signal });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data.categories;
}

export async function searchCategories(restaurantId, name, signal) {
    const categories = await getCategories(restaurantId, signal);

    return categories.filter(category => category.name.toLowerCase().includes(name.toLowerCase()));
}

export async function createCategory(category, signal) {
    const response = await fetch("/api/categories.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(category),
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function updateCategory(category, signal) {
    const response = await fetch(`/api/categories.php?id=${encodeURIComponent(category.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(category),
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.newdata;
}

export async function deleteCategory(id, signal) {
    const response = await fetch(`/api/categories.php?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
        signal,
    });
    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}
