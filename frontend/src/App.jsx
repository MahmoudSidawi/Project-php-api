import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { getCurrentUser } from "./features/auth/api/authApi";
import AppRoutes from "./routes/AppRoutes";

function App() {
    const [user, setUser] = useState(null);

    useEffect(() => {
        const controller = new AbortController();

        async function checkSession() {
            try {
                const savedUser = await getCurrentUser(controller.signal);
                if (!controller.signal.aborted) {
                    setUser(savedUser);
                }
            } catch {
                // Keep the public pages available if the session check fails.
            }
        }

        checkSession();
        return () => controller.abort();
    }, []);

    return (
        <>
            <Navbar user={user} />
            <AppRoutes onLogin={setUser} />
        </>
    );
}

export default App;
