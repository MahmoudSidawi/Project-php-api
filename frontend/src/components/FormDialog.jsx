import { useEffect, useRef, useState } from "react";

function FormDialog({ title, confirmText, onConfirm, onClose, children }) {
    const dialogRef = useRef(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Open the browser's dialog when React adds it to the page.
    useEffect(() => {
        const dialog = dialogRef.current;
        dialog.showModal();

        return () => {
            dialog.close();
        };
    }, []);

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
        <dialog
            ref={dialogRef}
            className="admin-modal"
            aria-labelledby="modal-title"
            onCancel={handleCancel}
        >
            <form onSubmit={handleSubmit}>
                <h2 id="modal-title">{title}</h2>
                <fieldset>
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
                </fieldset>
            </form>
        </dialog>
    );
}

export default FormDialog;
