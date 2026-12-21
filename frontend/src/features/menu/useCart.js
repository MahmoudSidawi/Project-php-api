import { useState } from "react";

function readCart(storageKey, fallback = []) {
    try {
        const savedCart = JSON.parse(localStorage.getItem(storageKey));
        return Array.isArray(savedCart) ? savedCart : [];
    } catch {
        return fallback;
    }
}

function useCart(restaurantId) {
    const storageKey = `restaurant-cart:${restaurantId}`;
    const [items, setItems] = useState(() => readCart(storageKey));
    const [saveFailed, setSaveFailed] = useState(false);
    const itemCount = items.reduce((total, item) => total + item.quantity, 0);

    function updateCart(changeItems) {
        const currentItems = saveFailed ? items : readCart(storageKey, items);
        const nextItems = changeItems(currentItems);
        setItems(nextItems);

        try {
            localStorage.setItem(storageKey, JSON.stringify(nextItems));
            setSaveFailed(false);
        } catch {
            setSaveFailed(true);
        }
    }

    function addProduct(product) {
        updateCart(currentItems => {
            const existingItem = currentItems.find(item => item.id === product.id);

            if (existingItem) {
                return currentItems.map(item => item.id === product.id
                    ? { ...item, quantity: item.quantity + 1 }
                    : item);
            }

            return [...currentItems, {
                id: product.id,
                name: product.name,
                price: product.price,
                quantity: 1,
            }];
        });
    }

    function decreaseProduct(productId) {
        updateCart(currentItems => currentItems
            .map(item => item.id === productId ? { ...item, quantity: item.quantity - 1 } : item)
            .filter(item => item.quantity > 0));
    }

    function removeProduct(productId) {
        updateCart(currentItems => currentItems.filter(item => item.id !== productId));
    }

    return { items, itemCount, addProduct, decreaseProduct, removeProduct, saveFailed };
}

export default useCart;
