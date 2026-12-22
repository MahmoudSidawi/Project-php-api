export default function DashboardPage({ user }) {
    if (!user) {
        return <h1>Dashboard</h1>;
    }

    return (
        <section>
            <h1>Dashboard</h1>
            <p>Name: {user.name}</p>
            <p>Email: {user.email}</p>
        </section>
    );
}
