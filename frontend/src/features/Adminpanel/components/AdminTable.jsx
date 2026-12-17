import { useState, useEffect } from "react";
import AdminModal from "./AdminModal";

function AdminTable({ title, getItems, searchItems, columns, renderCells, Form, deleteItem }) {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [searchName, setSearchName] = useState("");
    const [selectedItem, setSelectedItem] = useState(null);
    const [modal, setModal] = useState("");
    const [refresh, setRefresh] = useState(0);

    useEffect(() => {
        const controller = new AbortController();
        const name = searchName.trim();

        async function fetchItems() {
            setLoading(true);
            setError(null);

            try {
                let data;
                if (name === "") {
                    data = await getItems(controller.signal);
                } else {
                    data = await searchItems(name, controller.signal);
                }

                if (!controller.signal.aborted) {
                    setItems(data);
                }
            } catch (error) {
                if (!controller.signal.aborted) {
                    setError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        let timeoutId;
        if (name === "") {
            fetchItems();
        } else {
            timeoutId = setTimeout(fetchItems, 300);
        }

        return () => {
            clearTimeout(timeoutId);
            controller.abort();
        };
    }, [searchName, getItems, searchItems, refresh]);

    function handleAdd() {
        setSelectedItem(null);
        setModal("form");
    }

    function handleUpdate(item) {
        setSelectedItem(item);
        setModal("form");
    }

    function handleDelete(item) {
        setSelectedItem(item);
        setModal("delete");
    }

    async function confirmDelete() {
        await deleteItem(selectedItem.id);
    }

    function closeModal() {
        setModal("");
        setSelectedItem(null);
    }

    function handleSuccess() {
        closeModal();
        setLoading(true);
        setRefresh(refresh + 1);
    }

    function messageRow(message) {
        return (
            <tr>
                <td colSpan={columns.length + 1} role="status">{message}</td>
            </tr>
        );
    }

    let results;

    if (loading) {
        results = messageRow(`Loading ${title.toLowerCase()}...`);
    } else if (error) {
        results = messageRow(error);
    } else if (items.length === 0) {
        results = messageRow(`No ${title.toLowerCase()} found.`);
    } else {
        results = items.map(item => (
            <tr key={item.id}>
                {renderCells(item)}
                <td>
                    <div className="admin-actions">
                        <button type="button" onClick={() => handleUpdate(item)}>Update</button>
                        <button className="admin-delete" type="button" onClick={() => handleDelete(item)}>
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        ));
    }

    return (
        <section className="admin-list">
            <h1>{title}</h1>
            <div className="admin-toolbar">
                <input
                    type="search"
                    value={searchName}
                    placeholder="Search by name"
                    aria-label={`Search ${title.toLowerCase()} by name`}
                    onChange={(event) => setSearchName(event.target.value)}
                />
                <button className="admin-add" type="button" onClick={handleAdd}>Add</button>
            </div>
            <div className="admin-table-scroll">
                <table aria-label={title}>
                    <thead>
                        <tr>
                            {columns.map(column => (
                                <th scope="col" key={column}>{column}</th>
                            ))}
                            <th scope="col">Actions</th>
                        </tr>
                    </thead>
                    <tbody>{results}</tbody>
                </table>
            </div>
            {modal === "form" && (
                <Form item={selectedItem} onClose={closeModal} onSuccess={handleSuccess} />
            )}
            {modal === "delete" && (
                <AdminModal
                    title="Confirm delete"
                    confirmText="Yes"
                    cancelText="No"
                    onConfirm={confirmDelete}
                    onClose={closeModal}
                    onSuccess={handleSuccess}
                >
                    <p>Are you sure you want to delete <strong>{selectedItem.name}</strong>?</p>
                </AdminModal>
            )}
        </section>
    );
}

export default AdminTable;
