import { Link } from "react-router";
import useCart from "../useCart";
import "../styles/menu.css";

function CartPage({ restaurantId }) {
    const { items, addProduct, decreaseProduct, removeProduct, saveFailed } = useCart(restaurantId);

    return (
        <main className="menu-cart-page">
            <nav className="menu-navigation">
                <Link to={`/restaurants/${restaurantId}/menu`}>← Back to menu</Link>
            </nav>
            <h1>Cart</h1>

            {saveFailed && <p role="alert">Your browser couldn't save this cart.</p>}

            {items.length === 0 ? (
                <p>Your cart is empty.</p>
            ) : (
                <ul className="menu-cart-items">
                    {items.map(item => (
                        <li className="menu-cart-item" key={item.id}>
                            <div>
                                <strong>{item.name}</strong>
                                <p>${item.price}</p>
                            </div>

                            <div className="menu-cart-actions">
                                <button type="button" onClick={() => decreaseProduct(item.id)}>-</button>
                                <span aria-live="polite">{item.quantity}</span>
                                <button type="button" onClick={() => addProduct(item)}>+</button>
                                <button type="button" onClick={() => removeProduct(item.id)}>Remove</button>
                            </div>
                        </li>
                    ))}
                </ul>
            )}
        </main>
    );
}

export default CartPage;
