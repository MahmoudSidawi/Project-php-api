export async function login(email, password) {
    const response = await fetch("/api/login.php", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
    });
    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.status) {
        throw new Error(result?.message || "Login is unavailable. Please try again.");
    }

    return result.data;
}

export async function getCurrentUser(signal) {
    const response = await fetch("/api/me.php", { signal });

    if (!response.ok) {
        return null;
    }

    const result = await response.json();
    return result.status ? result.data : null;
}

export async function logout() {
    const response = await fetch("/api/logout.php", { method: "POST" });
    const result = await response.json().catch(() => null);

    if (!response.ok || !result?.status) {
        throw new Error(result?.message || "Couldn't log out. Please try again.");
    }
}
