import { useState } from "react";
import { createUser, updateUser } from "../api/usersApi";
import FormDialog from "../../../components/FormDialog";

function UserForm({ item, onClose, onSuccess }) {
    const [name, setName] = useState(item ? item.name : "");
    const [email, setEmail] = useState(item ? item.email : "");
    const [password, setPassword] = useState("");
    const [role, setRole] = useState(item ? item.role : "owner");

    let action = "Add";
    if (item) {
        action = "Update";
    }

    async function saveUser() {
        const user = {
            name: name,
            email: email,
            role: role,
        };

        if (item) {
            user.id = item.id;
            await updateUser(user);
        } else {
            user.password = password;
            await createUser(user);
        }
    }

    return (
        <FormDialog
            title={action + " User"}
            confirmText={action}
            onConfirm={saveUser}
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
                Email
                <input
                    name="email"
                    type="email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />
            </label>
            {!item && (
                <label>
                    Password
                    <input
                        name="password"
                        type="password"
                        autoComplete="new-password"
                        value={password}
                        onChange={(event) => setPassword(event.target.value)}
                        required
                    />
                </label>
            )}
            <label>
                Role
                <select
                    name="role"
                    value={role}
                    onChange={(event) => setRole(event.target.value)}
                >
                    <option value="owner">Owner</option>
                    <option value="super_admin">Super admin</option>
                </select>
            </label>
        </FormDialog>
    );
}

export default UserForm;
