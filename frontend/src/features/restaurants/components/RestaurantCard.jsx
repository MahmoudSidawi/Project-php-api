function RestaurantCard({ restaurant }) {
    return (
        <article className="restaurant-card">
            <form action="">
            <h2 className="restaurant-card__title">{restaurant.name}</h2>
            {restaurant.description && <p>{restaurant.description}</p>}
</form>
        </article>
    );
}

export default RestaurantCard;
