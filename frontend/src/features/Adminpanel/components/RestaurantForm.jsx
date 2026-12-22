import { useState } from "react";
import { CreateRestaurants, UpdateRestaurants } from "../api/restaurantsApi";
import { getOwnedRestaurant } from "../../Ownerpanel/api/restaurantsApi";
import FormDialog from "../../../components/FormDialog";

function RestaurantForm({ item, onClose, onSuccess }) {
    // Add starts with empty fields. Update starts with the selected row.
    const [name, setName] = useState(item ? item.name : "");
    const [ownerId, setOwnerId] = useState(item ? item.owner_id : "");
    const [description, setDescription] = useState(item ? item.description : "");
    const [published, setPublished] = useState(item ? Number(item.is_published) === 1 : false);

    let action = "Add";
    if (item) {
        action = "Update";
    }

    async function saveRestaurant() {
        const restaurant = {
            name: name,
            owner_id: Number(ownerId),
            description: description,
            is_published: published,
        };

        if (!item || Number(item.owner_id) !== restaurant.owner_id) {
            const ownedRestaurant = await getOwnedRestaurant(restaurant.owner_id);
            if (ownedRestaurant) {
                throw new Error("This owner already has a restaurant.");
            }
        }

        if (item) {
            restaurant.id = item.id;
            await UpdateRestaurants(restaurant);
        } else {
            await CreateRestaurants(restaurant);
        }
    }

    return (
        <FormDialog
            title={action + " Restaurant"}
            confirmText={action}
            onConfirm={saveRestaurant}
            onClose={onClose}
            onSuccess={onSuccess}
        >
            <label>
                Name
                <input
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />
            </label>
            <label>
                Owner ID
                <input
                    name="owner_id"
                    type="number"
                    min="1"
                    value={ownerId}
                    onChange={(event) => setOwnerId(event.target.value)}
                    required
                />
            </label>
            <label>
                Description
                <textarea
                    name="description"
                    rows="3"
                    value={description}
                    onChange={(event) => setDescription(event.target.value)}
                    required
                />
            </label>
            <label className="admin-checkbox">
                <input
                    type="checkbox"
                    name="is_published"
                    checked={published}
                    onChange={(event) => setPublished(event.target.checked)}
                />
                Published
            </label>
        </FormDialog>
    );
}

export default RestaurantForm;
