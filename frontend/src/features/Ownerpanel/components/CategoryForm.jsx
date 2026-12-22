import { useState } from "react";
import { useOutletContext } from "react-router";
import { createCategory, updateCategory } from "../api/categoriesApi";
import FormDialog from "../../../components/FormDialog";

function CategoryForm({ item, onClose, onSuccess }) {
    const { restaurant } = useOutletContext();
    const [name, setName] = useState(item ? item.name : "");

    let action = "Add";
    if (item) {
        action = "Update";
    }

    async function saveCategory() {
        const category = {
            restaurant_id: Number(restaurant.id),
            name: name.trim(),
        };

        if (item) {
            category.id = item.id;
            await updateCategory(category);
        } else {
            await createCategory(category);
        }
    }

    return (
        <FormDialog
            title={action + " Category"}
            confirmText={action}
            onConfirm={saveCategory}
            onClose={onClose}
            onSuccess={onSuccess}
        >
            <label>
                Name
                <input
                    name="name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    maxLength={255}
                    required
                />
            </label>
        </FormDialog>
    );
}

export default CategoryForm;
