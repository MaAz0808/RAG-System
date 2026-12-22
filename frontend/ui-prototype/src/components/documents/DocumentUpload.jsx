import { useRef, useState } from "react";
import {
  CloudUpload,
  File,
  X,
  LoaderCircle,
} from "lucide-react";
import toast from "react-hot-toast";

import formatFileSize from "../../utils/formatFileSize";

const MAX_FILE_SIZE = 20 * 1024 * 1024;
const MAX_FILES = 10;

export default function DocumentUpload({
  onUpload,
  uploading,
}) {
  const inputRef = useRef(null);

  const [files, setFiles] = useState([]);
  const [dragging, setDragging] = useState(false);

  function selectFiles(selectedFiles) {
    const validFiles = [];

    for (const file of selectedFiles) {
      if (file.size === 0) {
        toast.error(`${file.name} is empty`);
        continue;
      }

      if (file.size > MAX_FILE_SIZE) {
        toast.error(`${file.name} exceeds 20 MB`);
        continue;
      }

      const duplicate = [...files, ...validFiles].some(
        (item) =>
          item.name === file.name &&
          item.size === file.size &&
          item.lastModified === file.lastModified
      );

      if (duplicate) {
        toast.error(`${file.name} is already selected`);
        continue;
      }

      validFiles.push(file);
    }

    const availableSlots = MAX_FILES - files.length;

    if (validFiles.length > availableSlots) {
      toast.error("Maximum 10 files per upload");
    }

    setFiles((previous) => [
      ...previous,
      ...validFiles.slice(0, availableSlots),
    ]);
  }

  function handleDrop(event) {
    event.preventDefault();
    setDragging(false);

    if (!uploading) {
      selectFiles(Array.from(event.dataTransfer.files));
    }
  }

  function removeFile(index) {
    setFiles((previous) =>
      previous.filter((_, i) => i !== index)
    );
  }

  async function handleUpload() {
    if (!files.length || uploading) return;

    const success = await onUpload(files);

    if (success) {
      setFiles([]);
    }
  }

  return (
    <section className="space-y-4">

      <input
        ref={inputRef}
        type="file"
        multiple
        hidden
        disabled={uploading}
        onChange={(event) => {
          selectFiles(Array.from(event.target.files));
          event.target.value = "";
        }}
      />

      {/* Drag and drop area */}

      <div
        onDragOver={(event) => {
          event.preventDefault();

          if (!uploading) {
            setDragging(true);
          }
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`
          flex flex-col items-center justify-center
          rounded-2xl border-2 border-dashed p-8
          text-center transition-colors
          ${
            dragging
              ? "border-indigo-500 bg-indigo-500/10"
              : "border-[var(--workspace-border-hover)] bg-[var(--workspace-surface)]"
          }
        `}
      >

        <div className="mb-4 rounded-2xl bg-indigo-500/10 p-4 text-[var(--workspace-accent)]">
          <CloudUpload size={32} />
        </div>

        <h2 className="text-lg font-semibold">
          Drag & drop your files
        </h2>

        <p className="mt-2 text-sm text-[var(--workspace-muted)]">
          All file types accepted. Maximum 20 MB per file.
        </p>

        <button
          type="button"
          disabled={uploading}
          onClick={() => inputRef.current?.click()}
          className="mt-5 rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-hover)] px-5 py-2.5 text-sm font-medium transition-colors hover:border-indigo-500 disabled:opacity-50"
        >
          Browse files
        </button>

      </div>

      {/* Selected files */}

      {files.length > 0 && (
        <div className="rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] p-5">

          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">

            <h3 className="font-semibold">
              Selected files ({files.length}/{MAX_FILES})
            </h3>

            <button
              type="button"
              onClick={() => setFiles([])}
              disabled={uploading}
              className="text-sm text-[var(--workspace-muted)] hover:text-red-500"
            >
              Clear all
            </button>

          </div>

          <div className="space-y-2">

            {files.map((file, index) => (
              <div
                key={`${file.name}-${file.lastModified}-${index}`}
                className="flex items-center gap-3 rounded-lg bg-[var(--workspace-hover)] p-3"
              >

                <File
                  size={22}
                  className="shrink-0 text-[var(--workspace-accent)]"
                />

                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {file.name}
                  </p>

                  <p className="text-xs text-[var(--workspace-muted)]">
                    {formatFileSize(file.size)}
                  </p>
                </div>

                <button
                  type="button"
                  aria-label={`Remove ${file.name}`}
                  disabled={uploading}
                  onClick={() => removeFile(index)}
                  className="rounded-lg p-2 text-[var(--workspace-muted)] hover:text-red-500"
                >
                  <X size={18} />
                </button>

              </div>
            ))}

          </div>

          <div className="mt-5 flex justify-end">

            <button
              type="button"
              onClick={handleUpload}
              disabled={uploading}
              className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
            >
              {uploading ? (
                <>
                  <LoaderCircle size={18} className="animate-spin" />
                  Uploading...
                </>
              ) : (
                <>
                  <CloudUpload size={18} />
                  Upload {files.length} {files.length === 1 ? "file" : "files"}
                </>
              )}
            </button>

          </div>
        </div>
      )}

    </section>
  );
}