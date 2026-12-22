import { useState } from "react";
import { UpdateRestaurants } from "../../Adminpanel/api/restaurantsApi";
import FormDialog from "../../../components/FormDialog";

function RestaurantForm({ item, onClose, onSaved, onSuccess }) {
    const [name, setName] = useState(item.name);
    const [description, setDescription] = useState(item.description);
    const [published, setPublished] = useState(Number(item.is_published) === 1);

    async function saveRestaurant() {
        const restaurant = {
            id: item.id,
            owner_id: Number(item.owner_id),
            name: name.trim(),
            description: description.trim(),
            is_published: published,
        };

        const updated = await UpdateRestaurants(restaurant);
        onSaved(updated);
    }

    return (
        <FormDialog
            title="Update Restaurant"
            confirmText="Update"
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
