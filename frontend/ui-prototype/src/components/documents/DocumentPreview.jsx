import {
  lazy,
  Suspense,
  useEffect,
  useRef,
  useState,
} from "react";

import {
  X,
  FileText,
  Download,
  LoaderCircle,
  AlertCircle,
} from "lucide-react";

import { documentService } from "../../services/documentService";
import formatFileSize from "../../utils/formatFileSize";

const PdfViewer = lazy(() => import("./PdfViewer"));

const imageTypes = {
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  gif: "image/gif",
  bmp: "image/bmp",
};

const textExtensions = [
  "txt", "md", "csv", "json", "xml", "log",
  "java", "py", "js", "jsx", "ts", "tsx",
  "html", "css", "cpp", "c", "cs", "sql",
  "go", "php", "rb",
];

function PreviewLoader({ message }) {
  return (
    <div
      role="status"
      className="flex h-full items-center justify-center gap-3"
    >
      <LoaderCircle
        size={28}
        className="animate-spin text-[var(--workspace-accent)]"
      />

      <span className="text-sm">
        {message}
      </span>
    </div>
  );
}

export default function DocumentPreview({
  document,
  onClose,
  onDownload,
}) {
  const dialogRef = useRef(null);

  const [file, setFile] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const extension = (
    document.extension ||
    document.name.split(".").pop() ||
    ""
  ).toLowerCase();

  const isPdf = extension === "pdf";
  const isImage = Object.hasOwn(imageTypes, extension);
  const isText = textExtensions.includes(extension);

  const supported = isPdf || isImage || isText;

  useEffect(() => {
    const dialog = dialogRef.current;

    dialog.showModal();

    return () => dialog.close();
  }, []);

  useEffect(() => {
    if (!supported) return;

    let active = true;
    let objectUrl = null;

    async function loadFile() {
      try {
        const blob = await documentService.getDocumentFile(
          document.id
        );

        if (!active) return;

        if (isPdf) {
          const pdf = new File(
            [blob],
            document.name,
            { type: "application/pdf" }
          );

          setFile(pdf);
        }

        if (isImage) {
          const imageBlob = new Blob(
            [blob],
            { type: imageTypes[extension] }
          );

          objectUrl = URL.createObjectURL(imageBlob);

          setImageUrl(objectUrl);
        }

        if (isText) {
          const content = await blob
            .slice(0, 200000)
            .text();

          if (!active) return;

          setText(
            blob.size > 200000
              ? `${content}\n\n[Preview truncated]`
              : content
          );
        }
      } catch {
        if (active) {
          setError("Unable to load document preview.");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadFile();

    return () => {
      active = false;

      if (objectUrl) {
        URL.revokeObjectURL(objectUrl);
      }
    };
  }, [
    document.id,
    document.name,
    extension,
    isPdf,
    isImage,
    isText,
    supported,
  ]);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="preview-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="m-auto h-[85dvh] w-[94vw] max-w-6xl overflow-hidden rounded-2xl border border-[var(--workspace-border)] bg-[var(--workspace-surface)] text-[var(--workspace-text)] shadow-2xl backdrop:bg-black/60"
    >
      <div className="flex h-full min-h-0 flex-col">

        {/* Preview header */}
        <header className="flex items-center justify-between gap-3 border-b border-[var(--workspace-border)] p-4">

          <div className="flex min-w-0 items-center gap-3">

            <div className="shrink-0 rounded-xl bg-indigo-500/10 p-3 text-[var(--workspace-accent)]">
              <FileText size={23} />
            </div>

            <div className="min-w-0">
              <h2
                id="preview-title"
                title={document.name}
                className="truncate font-semibold"
              >
                {document.name}
              </h2>

              <p className="mt-1 text-xs text-[var(--workspace-muted)]">
                {document.category || "OTHER"}
                {" · "}
                {formatFileSize(document.size)}
              </p>
            </div>

          </div>

          <div className="flex shrink-0 items-center gap-2">

            <button
              type="button"
              title="Download original file"
              aria-label="Download original file"
              onClick={() => onDownload(document)}
              className="rounded-xl p-2 hover:bg-[var(--workspace-hover)]"
            >
              <Download size={21} />
            </button>

            <button
              type="button"
              autoFocus
              aria-label="Close preview"
              title="Close preview"
              onClick={onClose}
              className="rounded-xl p-2 hover:bg-[var(--workspace-hover)]"
            >
              <X size={23} />
            </button>

          </div>
        </header>

        {/* Preview content */}
        <div className="min-h-0 flex-1 overflow-hidden">

          {!supported ? (

            <div className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center">

              <FileText
                size={42}
                className="text-[var(--workspace-muted)]"
              />

              <h3 className="font-semibold">
                Preview unavailable
              </h3>

              <p className="max-w-md text-sm text-[var(--workspace-muted)]">
                This file format is not currently supported
                for preview. You can still download the
                original file.
              </p>

              <button
                type="button"
                onClick={() => onDownload(document)}
                className="mt-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700"
              >
                Download file
              </button>

            </div>

          ) : loading ? (

            <PreviewLoader message="Loading preview..." />

          ) : error ? (

            <div
              role="alert"
              className="flex h-full flex-col items-center justify-center gap-3 p-8 text-center"
            >
              <AlertCircle
                size={32}
                className="text-red-500"
              />

              <p>{error}</p>
            </div>

          ) : isPdf && file ? (

            <Suspense
              fallback={
                <PreviewLoader message="Preparing PDF viewer..." />
              }
            >
              <PdfViewer file={file} />
            </Suspense>

          ) : isImage ? (

            <div className="flex h-full items-center justify-center overflow-auto bg-[var(--workspace-hover)] p-4">

              <img
                src={imageUrl}
                alt={document.name}
                onError={() =>
                  setError("Unable to display this image.")
                }
                className="max-h-full max-w-full object-contain"
              />

            </div>

          ) : isText ? (

            <div className="h-full overflow-auto p-5">

              <pre className="whitespace-pre-wrap break-words font-mono text-sm leading-relaxed">
                {text}
              </pre>

            </div>

          ) : null}

        </div>
      </div>
    </dialog>
  );
}