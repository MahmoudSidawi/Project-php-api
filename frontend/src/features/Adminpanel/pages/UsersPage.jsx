import { getUsers, searchUsers, deleteUser } from "../api/usersApi";
import UserForm from "../components/UserForm";
import CrudTable from "../../../components/CrudTable";

export default function UsersPage() {
    return (
        <CrudTable
            title="Users"
            Form={UserForm}
            deleteItem={deleteUser}
            getItems={getUsers}
            searchItems={searchUsers}
            columns={["ID", "Name", "Email", "Role"]}
            renderCells={(user) => (
                <>
                    <td>{user.id}</td>
                    <th scope="row">{user.name}</th>
                    <td>{user.email}</td>
                    <td>{user.role}</td>
                </>
            )}
        />
    );
}
