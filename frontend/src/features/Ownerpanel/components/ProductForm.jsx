import { useEffect, useState } from "react";
import { useOutletContext } from "react-router";
import { getCategories } from "../api/categoriesApi";
import { createProduct, updateProduct } from "../api/productsApi";
import FormDialog from "../../../components/FormDialog";

function ProductForm({ item, onClose, onSuccess }) {
    const { restaurant } = useOutletContext();
    const restaurantId = restaurant.id;
    const [categories, setCategories] = useState([]);
    const [categoryError, setCategoryError] = useState("");
    const [name, setName] = useState(item ? item.name : "");
    const [categoryId, setCategoryId] = useState(item ? item.categoryId : "");
    const [price, setPrice] = useState(item ? item.price : "");
    const [available, setAvailable] = useState(item ? Number(item.is_available) === 1 : true);

    useEffect(() => {
        const controller = new AbortController();

        async function fetchCategories() {
            try {
                const data = await getCategories(restaurantId, controller.signal);
                if (!controller.signal.aborted) {
                    setCategories(data);
                    if (data.length === 0) {
                        setCategoryError("Add a category before adding products.");
                    }
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setCategoryError(error.message);
                }
            }
        }

        fetchCategories();
        return () => controller.abort();
    }, [restaurantId]);

    let action = "Add";
    if (item) {
        action = "Update";
    }

    const selectedCategoryId = categories.some(category => String(category.id) === String(categoryId))
        ? categoryId
        : "";

    async function saveProduct() {
        const product = {
            name: name.trim(),
            category_id: Number(selectedCategoryId),
            price: price,
            is_available: Number(available),
        };

        if (item) {
            product.id = item.id;
            await updateProduct(product);
        } else {
            await createProduct(product);
        }
    }

    return (
        <FormDialog
            title={action + " Product"}
            confirmText={action}
            onConfirm={saveProduct}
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
            <label>
                Category
                <select
                    name="category_id"
                    value={selectedCategoryId}
                    onChange={(event) => setCategoryId(event.target.value)}
                    required
                >
                    <option value="" disabled>Select a category</option>
                    {categories.map((category) => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    ))}
                </select>
            </label>
            {categoryError && <p role="alert">{categoryError}</p>}
            <label>
                Price
                <input
                    name="price"
                    type="number"
                    min="0"
                    max="99999999.99"
                    step="0.01"
                    value={price}
                    onChange={(event) => setPrice(event.target.value)}
                    required
                />
            </label>
            <label className="admin-checkbox">
                <input
                    type="checkbox"
                    name="is_available"
                    checked={available}
                    onChange={(event) => setAvailable(event.target.checked)}
                />
                Available
            </label>
        </FormDialog>
    );
}

export default ProductForm;
