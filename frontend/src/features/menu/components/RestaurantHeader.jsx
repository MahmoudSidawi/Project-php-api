import { Link } from "react-router";

function RestaurantHeader({ restaurant, cartPath, itemCount }) {
    return (
        <header className="menu-header">
            <div>
                <h1>{restaurant.name}</h1>
                <p>{restaurant.description}</p>
            </div>
            <Link className="menu-cart-link" to={cartPath} aria-label={`Cart, ${itemCount} items`}>
                <span aria-hidden="true">🛒</span>
                <span className="menu-cart-count" aria-hidden="true">{itemCount}</span>
            </Link>
        </header>
    );
}

export default RestaurantHeader;
