import { useCallback } from "react";
import { useOutletContext } from "react-router";
import { getCategories, searchCategories, deleteCategory } from "../api/categoriesApi";
import CategoryForm from "../components/CategoryForm";
import CrudTable from "../../../components/CrudTable";

export default function CategoriesPage() {
    const { restaurant } = useOutletContext();
    const restaurantId = restaurant.id;
    const getItems = useCallback((signal) => getCategories(restaurantId, signal), [restaurantId]);
    const searchItems = useCallback((name, signal) => searchCategories(restaurantId, name, signal), [restaurantId]);

    return (
        <CrudTable
            title="Categories"
            Form={CategoryForm}
            deleteItem={deleteCategory}
            getItems={getItems}
            searchItems={searchItems}
            columns={["Name"]}
            renderCells={(category) => (
                <th scope="row">{category.name}</th>
            )}
        />
    );
}
