import { getRestaurants, searchRestaurants, DeleteRestaurants } from "../api/restaurantsApi";
import RestaurantForm from "../components/RestaurantForm";
import CrudTable from "../../../components/CrudTable";

export default function AdminRestaurantsPage() {
    return (
        <CrudTable
            title="Restaurants"
            Form={RestaurantForm}
            deleteItem={DeleteRestaurants}
            getItems={getRestaurants}
            searchItems={searchRestaurants}
            columns={["ID", "Name", "Owner ID", "Description", "Status"]}
            renderCells={(restaurant) => (
                <>
                    <td>{restaurant.id}</td>
                    <th scope="row">{restaurant.name}</th>
                    <td>{restaurant.owner_id}</td>
                    <td>{restaurant.description}</td>
                    <td>{Number(restaurant.is_published) === 1 ? "Published" : "Unpublished"}</td>
                </>
            )}
        />
    );
}
