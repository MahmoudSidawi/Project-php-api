import { Link } from "react-router";

function RestaurantCard({ restaurant }) {
    return (
        <article className="restaurant-card">
            <Link
                className="restaurant-card__link"
                to={`/restaurants/${encodeURIComponent(restaurant.id)}/menu`}
            >
                <h2 className="restaurant-card__title">{restaurant.name}</h2>
                {restaurant.description && <p>{restaurant.description}</p>}
            </Link>
        </article>
    );
}

export default RestaurantCard;
