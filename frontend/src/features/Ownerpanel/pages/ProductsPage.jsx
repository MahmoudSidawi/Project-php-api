import { useCallback } from "react";
import { useOutletContext } from "react-router";
import { getProducts, searchProducts, deleteProduct } from "../api/productsApi";
import ProductForm from "../components/ProductForm";
import CrudTable from "../../../components/CrudTable";

export default function ProductsPage() {
    const { restaurant } = useOutletContext();
    const restaurantId = restaurant.id;
    const getItems = useCallback((signal) => getProducts(restaurantId, signal), [restaurantId]);
    const searchItems = useCallback((name, signal) => searchProducts(restaurantId, name, signal), [restaurantId]);

    return (
        <CrudTable
            title="Products"
            Form={ProductForm}
            deleteItem={deleteProduct}
            getItems={getItems}
            searchItems={searchItems}
            columns={["Name", "Category", "Price", "Availability"]}
            renderCells={(product) => (
                <>
                    <th scope="row">{product.name}</th>
                    <td>{product.categoryName}</td>
                    <td>{Number(product.price).toFixed(2)}</td>
                    <td>{Number(product.is_available) === 1 ? "Available" : "Unavailable"}</td>
                </>
            )}
        />
    );
}
