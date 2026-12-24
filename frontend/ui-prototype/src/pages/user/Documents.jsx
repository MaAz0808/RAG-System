import { useEffect, useState } from "react";

import {
  Files,
  FileText,
  FileCode,
  FileSpreadsheet,
  Image,
  Music,
  Video,
  Archive,
  Presentation,
  Search,
  Download,
  Trash2,
  RefreshCw,
  LoaderCircle,
  AlertCircle,
  Eye,
} from "lucide-react";

import toast from "react-hot-toast";

import { documentService } from "../../services/documentService";

import DocumentUpload from "../../components/documents/DocumentUpload";
import DeleteDocumentDialog from "../../components/documents/DeleteDocumentDialog";
import DocumentPreview from "../../components/documents/DocumentPreview";

import formatFileSize from "../../utils/formatFileSize";

const categoryIcons = {
  PDF: FileText,
  DOCUMENT: FileText,
  CODE: FileCode,
  SPREADSHEET: FileSpreadsheet,
  IMAGE: Image,
  AUDIO: Music,
  VIDEO: Video,
  ARCHIVE: Archive,
  PRESENTATION: Presentation,
};

export default function Documents() {
  const [documents, setDocuments] = useState([]);

  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);

  const [error, setError] = useState("");

  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("ALL");
  const [sortBy, setSortBy] = useState("newest");

  const [selectedDocument, setSelectedDocument] = useState(null);
  const [previewDocument, setPreviewDocument] = useState(null);

  const [deleting, setDeleting] = useState(false);
  const [downloadingId, setDownloadingId] = useState(null);

  // Load documents after opening the page.

  useEffect(() => {
    const controller = new AbortController();

    documentService
      .getDocuments({ signal: controller.signal })
      .then((data) => {
        if (!controller.signal.aborted) {
          setDocuments(data);
        }
      })
      .catch(() => {
        if (!controller.signal.aborted) {
          setError("Unable to load your documents.");
        }
      })
      .finally(() => {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      });

    return () => controller.abort();
  }, []);

  // Refresh document library.

  async function refreshDocuments() {
    setLoading(true);
    setError("");

    try {
      const data = await documentService.getDocuments();

      setDocuments(data);
    } catch {
      setError("Unable to load your documents.");
    } finally {
      setLoading(false);
    }
  }

  // Upload selected files.

  async function handleUpload(files) {
    setUploading(true);

    try {
      const result =
        await documentService.uploadDocuments(files);

      setDocuments((previous) => [
        ...result.documents,
        ...previous,
      ]);

      toast.success(
        `${result.documents.length} file(s) uploaded successfully`
      );

      return true;

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "File upload failed"
      );

      return false;

    } finally {
      setUploading(false);
    }
  }

  // Download original document.

  async function handleDownload(document) {
    setDownloadingId(document.id);

    try {
      const file =
        await documentService.getDocumentFile(document.id);

      const url = URL.createObjectURL(file);

      const link = window.document.createElement("a");

      link.href = url;
      link.download = document.name;

      window.document.body.appendChild(link);

      link.click();
      link.remove();

      setTimeout(() => {
        URL.revokeObjectURL(url);
      }, 30000);

      toast.success("Download started");

    } catch {
      toast.error("Unable to download the file");

    } finally {
      setDownloadingId(null);
    }
  }

  // Confirm and delete document.

  async function handleDelete() {
    if (!selectedDocument) return;

    setDeleting(true);

    try {
      await documentService.deleteDocument(
        selectedDocument.id
      );

      setDocuments((previous) =>
        previous.filter(
          (item) => item.id !== selectedDocument.id
        )
      );

      setSelectedDocument(null);

      toast.success("Document deleted successfully");

    } catch (error) {
      toast.error(
        error.response?.data?.message ||
        "Unable to delete document"
      );

    } finally {
      setDeleting(false);
    }
  }

  // Generate categories from stored documents.

  const categories = [
    ...new Set(
      documents.map(
        (document) => document.category || "OTHER"
      )
    ),
  ].sort();

  // Search, filter and sort documents.

  const filteredDocuments = documents
    .filter((document) =>
      document.name.toLowerCase().includes(
        search.trim().toLowerCase()
      )
    )
    .filter(
      (document) =>
        category === "ALL" ||
        (document.category || "OTHER") === category
    )
    .sort((a, b) => {
      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      if (sortBy === "size") {
        return b.size - a.size;
      }

      return (
        new Date(b.uploadedAt) -
        new Date(a.uploadedAt)
      );
    });

  // Calculate total storage.

  const totalSize = documents.reduce(
    (total, document) => total + document.size,
    0
  );

  return (
    <div className="space-y-6">

      {/* Page heading */}

      <section className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <h1 className="text-2xl font-semibold tracking-tight md:text-3xl">
            Documents
          </h1>

          <p className="mt-2 text-sm text-[var(--workspace-muted)]">
            Upload and organize your learning resources.
          </p>
        </div>

        <button
          type="button"
          aria-label="Refresh documents"
          onClick={refreshDocuments}
          disabled={loading || uploading || deleting}
          className="flex items-center gap-2 rounded-xl border border-[var(--workspace-border)] px-4 py-2.5 text-sm font-medium hover:bg-[var(--workspace-hover)] disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />

          Refresh
        </button>

      </section>

      {/* Upload component */}

      <DocumentUpload
        onUpload={handleUpload}
        uploading={uploading}
      />

      {/* Document library */}

      <section className="overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)]">

        <div className="border-b border-[var(--workspace-border)] p-5">

          <div className="mb-5 flex flex-wrap items-center justify-between gap-2">

            <div>
              <h2 className="text-lg font-semibold">
                My library
              </h2>

              <p className="mt-1 text-sm text-[var(--workspace-muted)]">
                {loading
                  ? "Loading documents..."
                  : `${documents.length} files · ${formatFileSize(totalSize)}`}
              </p>
            </div>

          </div>

          {/* Search and filter controls */}

          <div className="flex flex-col gap-3 lg:flex-row">

            {/* Search */}

            <div className="flex min-w-0 flex-1 items-center gap-2 rounded-xl border border-[var(--workspace-border)] px-3">

              <Search
                size={18}
                className="shrink-0 text-[var(--workspace-muted)]"
              />

              <input
                type="search"
                aria-label="Search documents"
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                placeholder="Search documents..."
                className="w-full bg-transparent py-3 text-sm outline-none placeholder:text-[var(--workspace-muted)]"
              />

            </div>

            {/* File category filter */}

            <select
              aria-label="Filter file categories"
              value={category}
              onChange={(event) =>
                setCategory(event.target.value)
              }
              className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-bg)] px-4 py-3 text-sm"
            >

              <option value="ALL">
                All file types
              </option>

              {categories.map((item) => (
                <option key={item} value={item}>
                  {item.charAt(0) +
                    item.slice(1).toLowerCase()}
                </option>
              ))}

            </select>

            {/* Sorting */}

            <select
              aria-label="Sort documents"
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="rounded-xl border border-[var(--workspace-border)] bg-[var(--workspace-bg)] px-4 py-3 text-sm"
            >
              <option value="newest">
                Newest first
              </option>

              <option value="name">
                Name A–Z
              </option>

              <option value="size">
                Largest first
              </option>
            </select>

          </div>
        </div>

        {/* Loading state */}

        {loading ? (

          <div className="space-y-4 p-6">

            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-14 animate-pulse rounded-lg bg-[var(--workspace-hover)]"
              />
            ))}

          </div>

        ) : error ? (

          /* Error state */

          <div className="p-12 text-center">

            <AlertCircle
              size={32}
              className="mx-auto text-red-500"
            />

            <p className="mt-3 text-sm">
              {error}
            </p>

            <button
              type="button"
              onClick={refreshDocuments}
              className="mt-4 text-sm font-medium text-[var(--workspace-accent)]"
            >
              Try again
            </button>

          </div>

        ) : filteredDocuments.length === 0 ? (

          /* Empty state */

          <div className="flex flex-col items-center justify-center p-12 text-center">

            <div className="rounded-2xl bg-[var(--workspace-hover)] p-4 text-[var(--workspace-muted)]">
              <Files size={32} />
            </div>

            <h3 className="mt-4 font-semibold">
              {documents.length
                ? "No matching files"
                : "Your library is empty"}
            </h3>

            <p className="mt-2 text-sm text-[var(--workspace-muted)]">
              {documents.length
                ? "Try changing your search or filter."
                : "Upload your first file to start building your library."}
            </p>

          </div>

        ) : (

          /* Document table */

          <div className="overflow-x-auto">

            <table className="w-full min-w-[760px] text-left text-sm">

              <thead className="border-b border-[var(--workspace-border)] bg-[var(--workspace-hover)] text-[var(--workspace-muted)]">

                <tr>
                  <th className="px-5 py-3 font-medium">
                    Name
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Size
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Uploaded
                  </th>

                  <th className="px-5 py-3 font-medium">
                    Status
                  </th>

                  <th className="px-5 py-3 text-right font-medium">
                    Actions
                  </th>
                </tr>

              </thead>

              <tbody>

                {filteredDocuments.map((document) => {

                  const Icon =
                    categoryIcons[document.category] ||
                    FileText;

                  return (
                    <tr
                      key={document.id}
                      className="border-b border-[var(--workspace-border)] last:border-b-0 hover:bg-[var(--workspace-hover)]"
                    >

                      {/* Document name and type */}

                      <td className="px-5 py-4">

                        <div className="flex items-center gap-3">

                          <div className="shrink-0 rounded-lg bg-indigo-500/10 p-3 text-[var(--workspace-accent)]">
                            <Icon size={22} />
                          </div>

                          <div className="min-w-0">

                            <p
                              title={document.name}
                              className="max-w-64 truncate font-medium"
                            >
                              {document.name}
                            </p>

                            <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                              {document.category || "OTHER"}
                            </p>

                          </div>
                        </div>

                      </td>

                      {/* File size */}

                      <td className="whitespace-nowrap px-5 py-4 text-[var(--workspace-muted)]">
                        {formatFileSize(document.size)}
                      </td>

                      {/* Upload date */}

                      <td className="whitespace-nowrap px-5 py-4 text-[var(--workspace-muted)]">
                        {new Date(
                          document.uploadedAt
                        ).toLocaleDateString("en-IN")}
                      </td>

                      {/* Document status */}

                      <td className="px-5 py-4">

                        <span className="rounded-full bg-blue-500/10 px-3 py-1 text-xs font-medium text-[var(--workspace-blue)]">
                          {document.status === "UPLOADED"
                            ? "Uploaded"
                            : document.status}
                        </span>

                      </td>

                      {/* Document actions */}

                      <td className="px-5 py-4">

                        <div className="flex justify-end gap-2">

                          {/* Preview button */}

                          <button
                            type="button"
                            title="Preview file"
                            aria-label={`Preview ${document.name}`}
                            onClick={() =>
                              setPreviewDocument(document)
                            }
                            className="rounded-lg p-2 text-[var(--workspace-muted)] hover:text-[var(--workspace-accent)]"
                          >
                            <Eye size={18} />
                          </button>

                          {/* Download button */}

                          <button
                            type="button"
                            title="Download file"
                            aria-label={`Download ${document.name}`}
                            disabled={downloadingId !== null}
                            onClick={() =>
                              handleDownload(document)
                            }
                            className="rounded-lg p-2 text-[var(--workspace-muted)] hover:text-[var(--workspace-accent)] disabled:opacity-50"
                          >
                            {downloadingId === document.id ? (
                              <LoaderCircle
                                size={18}
                                className="animate-spin"
                              />
                            ) : (
                              <Download size={18} />
                            )}
                          </button>

                          {/* Delete button */}

                          <button
                            type="button"
                            title="Delete file"
                            aria-label={`Delete ${document.name}`}
                            onClick={() =>
                              setSelectedDocument(document)
                            }
                            className="rounded-lg p-2 text-[var(--workspace-muted)] hover:text-red-500"
                          >
                            <Trash2 size={18} />
                          </button>

                        </div>

                      </td>

                    </tr>
                  );
                })}

              </tbody>
            </table>
          </div>

        )}

      </section>

      {/* Document Preview Dialog */}

      {previewDocument && (
        <DocumentPreview
          key={previewDocument.id}
          document={previewDocument}
          onClose={() => setPreviewDocument(null)}
          onDownload={handleDownload}
        />
      )}

      {/* Delete Confirmation Dialog */}

      {selectedDocument && (
        <DeleteDocumentDialog
          document={selectedDocument}
          deleting={deleting}
          onCancel={() => setSelectedDocument(null)}
          onConfirm={handleDelete}
        />
      )}

    </div>
  );
}