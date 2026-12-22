import { useState } from "react";

function FormDialog({ title, confirmText, onConfirm, onClose, children }) {
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    async function handleSubmit(event) {
        event.preventDefault();
        if (saving) {
            return;
        }

        setSaving(true);
        setError("");

        try {
            await onConfirm();
            onClose(true);
        } catch (error) {
            setError(error.message);
            setSaving(false);
        }
    }

    function handleCancel(event) {
        event.preventDefault();
        if (!saving) {
            onClose(false);
        }
    }

    let buttonText = confirmText;
    if (saving) {
        buttonText = "Please wait...";
    }

    return (
        <dialog open className="admin-modal" aria-labelledby="modal-title">
            <form onSubmit={handleSubmit}>
                <h2 id="modal-title">{title}</h2>
                <div className="form-fields">
                    {children}
                    {error && <p role="alert">{error}</p>}
                    <div className="admin-actions">
                        <button type="button" onClick={handleCancel}>
                            Cancel
                        </button>
                        <button type="submit" className="admin-add">
                            {buttonText}
                        </button>
                    </div>
                </div>
            </form>
        </dialog>
    );
}

export default FormDialog;
