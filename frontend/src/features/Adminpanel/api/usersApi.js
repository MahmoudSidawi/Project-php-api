export async function getUsers(signal) {
    const response = await fetch(`/api/superadmin.php`, { signal: signal });

    const result = await response.json();

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function searchUsers(name, signal) {
    const query =`?name=${encodeURIComponent(name)}`;
    const response = await fetch(`/api/superadmin.php${query}`, { signal });
    const result = await response.json();

    if (response.status === 404 && result.data?.length === 0) {
        return [];
    }

    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }

    return result.data;
}

export async function createUser(user) {
    const response = await fetch("/api/superadmin.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
    });
    const result = await response.json();
    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }
    return result.data;
}

export async function updateUser(user) {
    const response = await fetch(`/api/superadmin.php?id=${encodeURIComponent(user.id)}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
    });
    const result = await response.json();
    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }
    return result.new_data;
}

export async function deleteUser(id) {
    const response = await fetch(`/api/superadmin.php?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
    });
    const result = await response.json();
    if (!response.ok || !result.status) {
        throw new Error(result.message);
    }
    return result.data;
}
