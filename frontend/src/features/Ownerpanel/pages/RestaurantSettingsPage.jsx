import { useState } from "react";
import { useOutletContext } from "react-router";
import RestaurantForm from "../components/RestaurantForm";

export default function RestaurantSettingsPage() {
    const { restaurant, setRestaurant } = useOutletContext();
    const [editing, setEditing] = useState(false);

    function handleUpdate() {
        setEditing(true);
    }

    function closeModal() {
        setEditing(false);
    }

    return (
        <section className="admin-list">
            <h1>My Restaurant</h1>
            <div className="admin-toolbar">
                <h2>{restaurant.name}</h2>
                <button type="button" className="admin-add" onClick={handleUpdate}>
                    Update
                </button>
            </div>
            <p className="owner-restaurant-description">{restaurant.description}</p>
            <p>{Number(restaurant.is_published) === 1 ? "Published" : "Unpublished"}</p>
            {editing && (
                <RestaurantForm
                    item={restaurant}
                    onClose={closeModal}
                    onSaved={setRestaurant}
                    onSuccess={closeModal}
                />
            )}
        </section>
    );
}
