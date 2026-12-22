import { useEffect, useRef } from "react";
import { Trash2, LoaderCircle } from "lucide-react";

export default function DeleteDocumentDialog({
  document,
  deleting,
  onCancel,
  onConfirm,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => {
      dialog.close();
    };
  }, []);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="delete-document-title"
      onCancel={(event) => {
        event.preventDefault();

        if (!deleting) {
          onCancel();
        }
      }}
      className="m-auto w-[calc(100%-2rem)] max-w-md rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-6 text-[var(--workspace-text)] backdrop:bg-black/60"
    >

      <div className="mb-4 inline-flex rounded-xl bg-red-500/10 p-3 text-red-500">
        <Trash2 size={24} />
      </div>

      <h2
        id="delete-document-title"
        className="text-xl font-semibold"
      >
        Delete document?
      </h2>

      <p className="mt-3 break-words text-sm leading-relaxed text-[var(--workspace-muted)]">
        Are you sure you want to delete{" "}
        <strong className="text-[var(--workspace-text)]">
          {document.name}
        </strong>
        ? This action cannot be undone.
      </p>

      <div className="mt-6 flex justify-end gap-3">

        <button
          type="button"
          autoFocus
          disabled={deleting}
          onClick={onCancel}
          className="rounded-xl border border-[var(--workspace-border)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--workspace-hover)]"
        >
          Cancel
        </button>

        <button
          type="button"
          disabled={deleting}
          onClick={onConfirm}
          className="flex items-center gap-2 rounded-xl bg-red-600 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-700 disabled:opacity-60"
        >
          {deleting && (
            <LoaderCircle size={16} className="animate-spin" />
          )}

          {deleting ? "Deleting..." : "Delete file"}

        </button>

      </div>
    </dialog>
  );
}