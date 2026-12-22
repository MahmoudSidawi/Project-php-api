import { useState } from "react";
import { useNavigate } from "react-router";
import { login } from "../api/authApi";

function LoginPage({ onLogin }) {
    const navigate = useNavigate();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event) {
        event.preventDefault();
        const form = new FormData(event.currentTarget);
        setError("");
        setLoading(true);

        try {
            const user = await login(form.get("email"), form.get("password"));
            onLogin(user);
            if (user.role === "super_admin") {
                navigate("/admin", { replace: true });
            } else {
                navigate("/owner", { replace: true });
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <main className="login-page">
            <h1>Log in</h1>
            <form className="login-form" onSubmit={handleSubmit}>
                <label htmlFor="login-email">Email</label>
                <input id="login-email" name="email" type="email" autoComplete="username" required />

                <label htmlFor="login-password">Password</label>
                <input id="login-password" name="password" type="password" autoComplete="current-password" required />

                {error && <p role="alert">{error}</p>}
                <button type="submit" disabled={loading}>Log in</button>
            </form>
        </main>
    );
}

export default LoginPage;
