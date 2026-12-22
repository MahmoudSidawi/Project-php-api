import { useState } from "react";
import { Link } from "react-router";
import { logout } from "../features/auth/api/authApi";

function Navbar({ user }) {
    const [loggingOut, setLoggingOut] = useState(false);
    const [error, setError] = useState("");

    async function handleLogout() {
        setLoggingOut(true);
        setError("");

        try {
            await logout();
            window.location.replace("/login");
        } catch (error) {
            setError(error.message);
        } finally {
            setLoggingOut(false);
        }
    }

    return (
        <nav className="site-navbar" aria-label="Main navigation">
            <Link to="/">Restaurants</Link>
            <div className="site-navbar-links">
                {user?.role === "super_admin" && <Link to="/admin">Dashboard</Link>}
                {user?.role === "owner" && <Link to="/owner">Dashboard</Link>}
                {user ? (
                    <>
                        <span>{user.name}</span>
                        <button type="button" onClick={handleLogout} disabled={loggingOut}>
                            Log out
                        </button>
                        {error && <span role="alert">{error}</span>}
                    </>
                ) : (
                    <Link to="/login">Log in</Link>
                )}
            </div>
        </nav>
    );
}

export default Navbar;
