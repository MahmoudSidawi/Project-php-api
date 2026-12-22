import { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import { getCurrentUser } from "./features/auth/api/authApi";
import AppRoutes from "./routes/AppRoutes";

function App() {
    const [user, setUser] = useState(undefined);

    useEffect(() => {
        const controller = new AbortController();

        async function checkSession() {
            try {
                const savedUser = await getCurrentUser(controller.signal);
                if (!controller.signal.aborted) {
                    setUser(current => current === undefined ? savedUser : current);
                }
            } catch {
                if (!controller.signal.aborted) {
                    setUser(current => current === undefined ? null : current);
                }
            }
        }

        checkSession();
        return () => controller.abort();
    }, []);

    return (
        <>
            <Navbar user={user} />
            <AppRoutes user={user} onLogin={setUser} />
        </>
    );
}

export default App;
