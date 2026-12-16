function RestaurantHeader({ restaurant }) {
    return (
        <header>
            <h1>{restaurant.name}</h1>
            <p>{restaurant.description}</p>
        </header>
    );
}

export default RestaurantHeader;